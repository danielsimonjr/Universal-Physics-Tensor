/**
 * The models file: the one place that names the model, the context length and the host of each
 * task role.
 *
 * A command asks for a role and gets a model, a context length and a host. No other module
 * holds a model name or a server address. Every failure is a {@link ModelsFileError} that names
 * the path of the file and the reason.
 *
 * The file is read at each use, and only by a caller that needs a model. This module does not
 * read the file when it loads. It loads the YAML parser with a dynamic `import()` at the first
 * parse, so the library import and every command that needs no model never load the parser.
 *
 * @module core/models-file
 */

import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

/** The environment variable that names the models file. When it is unset or blank, the file in the package root is read. @internal */
export const MODELS_FILE_ENV = 'UPT_MODELS_FILE';

/** The role that names the embedding model of the Ollama embedder and of `upt retrieve --embed`. @internal */
export const EMBED_ROLE = 'embed';

/** The role that names the model that the atlas benchmark scripts start for each isolated instance. @internal */
export const BENCHMARK_MODEL_ROLE = 'benchmark-model';

/** The version of the file format that this module reads. @internal */
export const SCHEMA_VERSION = 1;

/** The providers that a host can have. Only an `ollama` host has a URL and needs a context length. @internal */
export const PROVIDERS = ['ollama', 'anthropic', 'openai', 'google'] as const;
/** One of {@link PROVIDERS}. @internal */
export type Provider = (typeof PROVIDERS)[number];

/** The largest context length that the check accepts. @internal */
export const MAX_NUM_CTX = 2147483647;

/** The form of a role name and of a host name: lower-case letters, digits and hyphens. */
const NAME = /^[a-z][a-z0-9-]*$/;

/** One model server or one model service. @internal */
export interface Host {
  provider: Provider;
  /** The base URL. An `ollama` host must have one. */
  url?: string;
}

/** The model of one task role. @internal */
export interface Role {
  model: string;
  /** The name of an entry of `hosts`. */
  host: string;
  /** The context length in tokens. A role of an `ollama` host must have one. */
  num_ctx?: number;
}

/** The checked content of a models file. @internal */
export interface ModelsFile {
  /** The path that the content came from. Error texts name it. */
  path: string;
  schema: number;
  hosts: Record<string, Host>;
  roles: Record<string, Role>;
}

/** A role with its host, ready for a request. @internal */
export interface ResolvedRole {
  /** The path of the models file that the role came from. */
  path: string;
  role: string;
  model: string;
  num_ctx?: number;
  host: Host & { name: string };
}

/** Values that the flags or the environment variables of a tool give for one role. A blank value counts as absent. @internal */
export interface RoleOverride {
  model?: string | undefined;
  num_ctx?: string | undefined;
}

/** The one error of this module. `path` is the models file and `reason` says what is wrong. @internal */
export class ModelsFileError extends Error {
  readonly path: string;
  readonly reason: string;

  /** Build the error from the path of the file and the reason. */
  constructor(path: string, reason: string) {
    super(`models file ${path}: ${reason}`);
    this.name = 'ModelsFileError';
    this.path = path;
    this.reason = reason;
  }
}

/** The YAML parser, as the dynamic `import()` gives it. */
type YamlModule = typeof import('yaml');

let yamlModule: Promise<YamlModule> | undefined;

/** The YAML parser. The first call loads it. Nothing else in this module touches it. */
function loadYaml(): Promise<YamlModule> {
  yamlModule ??= import('yaml');
  return yamlModule;
}

/**
 * The file that ships in the package root. From `src/core/` and from `dist/core/` the root is
 * two folders up.
 * @internal
 */
export function shippedModelsPath(): string {
  return fileURLToPath(new URL('../../models.yaml', import.meta.url));
}

/**
 * The path of the models file: the value of {@link MODELS_FILE_ENV}, else the shipped file.
 * A blank value counts as absent.
 * @internal
 */
export function modelsPath(source: Record<string, string | undefined> = process.env): string {
  const value = source[MODELS_FILE_ENV]?.trim();
  return value === undefined || value === '' ? shippedModelsPath() : value;
}

/**
 * Read and check the models file at `path`.
 *
 * @throws ModelsFileError when the file cannot be read or fails the check.
 * @internal
 */
export async function readModelsFile(path: string): Promise<ModelsFile> {
  let text: string;
  try {
    text = readFileSync(path, 'utf8');
  } catch (err) {
    throw new ModelsFileError(path, `cannot read the file (${errorCode(err)})`);
  }
  return parseModelsFile(text, path);
}

/**
 * Check the text of a models file and return its content.
 *
 * The check accepts plain mappings, text and whole numbers only. It refuses an anchor, an
 * alias, a tag, a duplicate key and a second document, so that two YAML parsers cannot read one
 * file in two ways.
 *
 * @param text The content of the file.
 * @param path The path that error texts name. The function does not read it.
 * @throws ModelsFileError on the first rule that the text breaks.
 * @internal
 */
export async function parseModelsFile(text: string, path: string): Promise<ModelsFile> {
  const fail = (reason: string): never => {
    throw new ModelsFileError(path, reason);
  };
  const { isAlias, isMap, isNode, parseAllDocuments, visit } = await loadYaml();

  const docs = parseAllDocuments(text, { uniqueKeys: true, version: '1.2' });
  if (docs.length > 1) fail('the file must hold one document');
  const doc = docs[0];
  if (!doc) return fail('the top level must be a mapping');
  const first = doc.errors[0];
  if (first) fail(`not valid YAML (${first.message.split('\n')[0]})`);

  visit(doc, {
    Alias: () => fail('an alias is not allowed'),
    Node: (_key, node) => {
      if (isNode(node) && !isAlias(node)) {
        if (node.anchor !== undefined) fail('an anchor is not allowed');
        if (node.tag !== undefined) fail(`a tag is not allowed (${node.tag})`);
      }
    },
  });
  if (!isMap(doc.contents)) fail('the top level must be a mapping');

  const top = asMapping(doc.toJS(), 'the top level', fail);
  onlyKeys(top, ['schema', 'hosts', 'roles'], 'the top level', fail);
  if (top['schema'] !== SCHEMA_VERSION) {
    fail(`schema must be ${SCHEMA_VERSION}, and the file has ${JSON.stringify(top['schema'])}`);
  }

  const hosts: Record<string, Host> = {};
  for (const [name, raw] of Object.entries(asMapping(top['hosts'], 'hosts', fail))) {
    const where = `host "${name}"`;
    if (!NAME.test(name)) fail(`${where}: a name has lower-case letters, digits and hyphens only`);
    const h = asMapping(raw, where, fail);
    onlyKeys(h, ['provider', 'url'], where, fail);
    const provider = h['provider'];
    if (typeof provider !== 'string' || !(PROVIDERS as readonly string[]).includes(provider)) {
      fail(`${where}: provider must be one of ${PROVIDERS.join(', ')}`);
    }
    const host: Host = { provider: provider as Provider };
    if (h['url'] !== undefined || provider === 'ollama') {
      if (!isHttpUrl(h['url'])) fail(`${where}: url must be an http or https URL`);
      host.url = h['url'] as string;
    }
    hosts[name] = host;
  }

  const roles: Record<string, Role> = {};
  for (const [name, raw] of Object.entries(asMapping(top['roles'], 'roles', fail))) {
    const where = `role "${name}"`;
    if (!NAME.test(name)) fail(`${where}: a name has lower-case letters, digits and hyphens only`);
    const r = asMapping(raw, where, fail);
    onlyKeys(r, ['model', 'num_ctx', 'host'], where, fail);
    const model = r['model'];
    if (typeof model !== 'string' || model.trim() === '') fail(`${where}: model must be text that is not blank`);
    const hostName = r['host'];
    if (typeof hostName !== 'string') fail(`${where}: host must be the name of a host`);
    const host = own(hosts, hostName as string);
    if (!host) return fail(`${where}: host "${String(hostName)}" is not in hosts`);
    const role: Role = { model: (model as string).trim(), host: hostName as string };
    if (r['num_ctx'] !== undefined || host.provider === 'ollama') {
      if (!isNumCtx(r['num_ctx'])) fail(`${where}: num_ctx must be a whole number from 1 to ${MAX_NUM_CTX}`);
      role.num_ctx = r['num_ctx'] as number;
    }
    roles[name] = role;
  }

  return { path, schema: SCHEMA_VERSION, hosts, roles };
}

/**
 * The model, the context length and the host of one role.
 *
 * `override` holds the values of the flags or the environment variables of the tool. A value that
 * is not blank replaces the value of the file. This is the precedence of every consumer: the flag
 * or the variable of the tool, then the file, then an error.
 *
 * @throws ModelsFileError when the file does not hold the role, or when the override of the
 * context length is not a valid number. The error names the roles that the file holds.
 * @internal
 */
export function resolveRole(file: ModelsFile, role: string, override: RoleOverride = {}): ResolvedRole {
  const entry = own(file.roles, role);
  if (!entry) {
    const held = Object.keys(file.roles).sort().join(', ') || 'none';
    throw new ModelsFileError(file.path, `role "${role}" is not in the file. The file holds: ${held}`);
  }
  const host = own(file.hosts, entry.host);
  if (!host) throw new ModelsFileError(file.path, `role "${role}": host "${entry.host}" is not in hosts`);

  const out: ResolvedRole = { path: file.path, role, model: entry.model, host: { name: entry.host, ...host } };
  if (entry.num_ctx !== undefined) out.num_ctx = entry.num_ctx;

  const model = override.model?.trim();
  if (model) out.model = model;
  const ctx = override.num_ctx?.trim();
  if (ctx) {
    const n = /^[0-9]{1,10}$/.test(ctx) ? Number(ctx) : NaN;
    if (!isNumCtx(n)) {
      throw new ModelsFileError(file.path, `role "${role}": the override of num_ctx ("${ctx}") is not a whole number from 1 to ${MAX_NUM_CTX}`);
    }
    out.num_ctx = n;
  }
  return out;
}

/**
 * Read the models file now and resolve one role. A caller that needs a model calls this at the
 * point of use: the file is read again at each call.
 *
 * @param source The environment that names the file. The default is the process environment.
 * @throws ModelsFileError when the file cannot be read, fails the check or lacks the role.
 * @internal
 */
export async function loadRole(
  role: string,
  override: RoleOverride = {},
  source: Record<string, string | undefined> = process.env,
): Promise<ResolvedRole> {
  return resolveRole(await readModelsFile(modelsPath(source)), role, override);
}

/**
 * The embed guard. Vectors of two embedding models are not comparable, so a consumer that holds
 * an index calls this function before it embeds.
 *
 * @param resolved The embedding role from {@link resolveRole}.
 * @param indexedModel The model that the index records.
 * @throws Error when the index records no model, or a model other than the model of the role.
 * The message names both models.
 * @internal
 */
export function assertEmbedModel(resolved: ResolvedRole, indexedModel: string): void {
  const indexed = indexedModel.trim();
  if (indexed === '') throw new Error(`the index records no embedding model, and role "${resolved.role}" uses ${resolved.model}`);
  if (indexed !== resolved.model) {
    throw new Error(
      `the index holds vectors of ${indexed}, and role "${resolved.role}" uses ${resolved.model}. Make a new index run, or restore the model.`,
    );
  }
}

/** True for a whole number from 1 to {@link MAX_NUM_CTX}. Text and booleans are refused. */
function isNumCtx(v: unknown): v is number {
  return typeof v === 'number' && Number.isInteger(v) && v >= 1 && v <= MAX_NUM_CTX;
}

/**
 * The entry of `map` with the key `key`, or `undefined`. A plain object also answers for
 * inherited names such as `constructor` and `toString`. This lookup reads own keys only.
 */
function own<T>(map: Record<string, T>, key: string): T | undefined {
  return Object.hasOwn(map, key) ? map[key] : undefined;
}

/** True for text that parses as a URL with the scheme `http` or `https`. */
function isHttpUrl(v: unknown): boolean {
  if (typeof v !== 'string') return false;
  try {
    const u = new URL(v);
    return (u.protocol === 'http:' || u.protocol === 'https:') && u.hostname !== '';
  } catch {
    return false;
  }
}

/** `v` as a plain mapping, or fail with the name of the place. */
function asMapping(v: unknown, where: string, fail: (reason: string) => never): Record<string, unknown> {
  if (typeof v !== 'object' || v === null || Array.isArray(v)) return fail(`${where} must be a mapping`);
  return v as Record<string, unknown>;
}

/** Fail on the first key of `m` that `allowed` does not list. */
function onlyKeys(m: Record<string, unknown>, allowed: string[], where: string, fail: (reason: string) => never): void {
  for (const key of Object.keys(m)) {
    if (!allowed.includes(key)) fail(`${where}: unknown key "${key}"`);
  }
}

/** The code of a file system error, or its text when it has no code. */
function errorCode(err: unknown): string {
  const code = (err as NodeJS.ErrnoException | undefined)?.code;
  return typeof code === 'string' ? code : String(err);
}
