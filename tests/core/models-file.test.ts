/**
 * The reader of the models file: `models.yaml` names every model, and `src/core/models-file.ts`
 * reads and checks it. Every control here uses a temporary file. No test reaches a model host.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  BENCHMARK_MODEL_ROLE,
  EMBED_ROLE,
  MODELS_FILE_ENV,
  ModelsFileError,
  assertEmbedModel,
  loadRole,
  modelsPath,
  parseModelsFile,
  readModelsFile,
  resolveRole,
  shippedModelsPath,
} from '../../src/core/models-file.js';
import { tempDir } from '../helpers/tmp.js';

const GOOD = `
schema: 1
hosts:
  local: { provider: ollama, url: "http://ollama.example:11434" }
  cloud: { provider: anthropic }
roles:
  chat:   { model: "alpha9:1b", num_ctx: 131072, host: local }
  vision: { model: "beta7-mix:latest", num_ctx: 8192, host: local }
  review: { model: "claude-test-1", host: cloud }
`;

/** The reason of the error that `text` gives, or fail when it gives none. */
async function reasonOf(text: string): Promise<string> {
  try {
    await parseModelsFile(text, 'X:/models.yaml');
  } catch (err) {
    expect(err).toBeInstanceOf(ModelsFileError);
    const e = err as ModelsFileError;
    expect(e.path).toBe('X:/models.yaml');
    expect(e.message).toContain('X:/models.yaml');
    return e.reason;
  }
  throw new Error('the text was accepted');
}

describe('parseModelsFile', () => {
  it('gives the hosts and the roles of a valid file', async () => {
    const f = await parseModelsFile(GOOD, 'X:/models.yaml');
    expect(f.schema).toBe(1);
    expect(f.hosts['local']).toEqual({ provider: 'ollama', url: 'http://ollama.example:11434' });
    expect(f.hosts['cloud']).toEqual({ provider: 'anthropic' });
    expect(f.roles['chat']).toEqual({ model: 'alpha9:1b', num_ctx: 131072, host: 'local' });
    expect(f.roles['review']).toEqual({ model: 'claude-test-1', host: 'cloud' });
  });

  it('refuses text that is not YAML, and a top level that is not a mapping', async () => {
    expect(await reasonOf('roles: [unclosed')).toMatch(/YAML/);
    expect(await reasonOf('- a\n- b\n')).toMatch(/top level/);
    expect(await reasonOf('')).toMatch(/top level/);
  });

  it('refuses an unknown schema version, and a missing one', async () => {
    expect(await reasonOf(GOOD.replace('schema: 1', 'schema: 2'))).toMatch(/schema/);
    expect(await reasonOf(GOOD.replace('schema: 1\n', ''))).toMatch(/schema/);
  });

  it('refuses an unknown key at each level', async () => {
    expect(await reasonOf(`${GOOD}extra: 1\n`)).toMatch(/unknown key "extra"/);
    expect(await reasonOf(GOOD.replace('host: cloud }', 'host: cloud, temp: 1 }'))).toMatch(/unknown key "temp"/);
    expect(await reasonOf(GOOD.replace('provider: anthropic }', 'provider: anthropic, key: x }'))).toMatch(/unknown key "key"/);
  });

  it('needs a model and a host in each role', async () => {
    expect(await reasonOf(GOOD.replace('model: "claude-test-1", ', ''))).toMatch(/role "review".*model/);
    expect(await reasonOf(GOOD.replace(', host: cloud', ''))).toMatch(/role "review".*host/);
    expect(await reasonOf(GOOD.replace('"claude-test-1"', '"  "'))).toMatch(/role "review".*model/);
  });

  it('needs the host of a role to be in hosts', async () => {
    expect(await reasonOf(GOOD.replace('host: cloud', 'host: mars'))).toMatch(/host "mars"/);
  });

  it('refuses a host that is a property of every object', async () => {
    for (const name of ['constructor', 'valueof', 'hasownproperty']) {
      expect(await reasonOf(GOOD.replace('host: cloud', `host: ${name}`)), name).toMatch(new RegExp(`host "${name}" is not in hosts`));
    }
    expect(await reasonOf(GOOD.replace('host: cloud', 'host: toString'))).toMatch(/host "toString" is not in hosts/);
  });

  it('accepts a host or a role named constructor as an ordinary entry', async () => {
    const text = GOOD.replace('  cloud: {', '  constructor: {').replace('host: cloud', 'host: constructor').replace('  review:', '  constructor:');
    const f = await parseModelsFile(text, 'X:/models.yaml');
    expect(resolveRole(f, 'constructor')).toEqual({
      path: 'X:/models.yaml',
      role: 'constructor',
      model: 'claude-test-1',
      host: { name: 'constructor', provider: 'anthropic' },
    });
  });

  it('needs a context length for a role of an ollama host, and bounds it', async () => {
    expect(await reasonOf(GOOD.replace('num_ctx: 8192, ', ''))).toMatch(/role "vision".*num_ctx/);
    for (const bad of ['0', '-1', '1.5', '2147483648', '"8192"', 'true']) {
      expect(await reasonOf(GOOD.replace('num_ctx: 8192', `num_ctx: ${bad}`)), bad).toMatch(/num_ctx/);
    }
  });

  it('needs an http or https URL for an ollama host', async () => {
    expect(await reasonOf(GOOD.replace(', url: "http://ollama.example:11434"', ''))).toMatch(/host "local".*url/);
    expect(await reasonOf(GOOD.replace('http://ollama.example:11434', 'ftp://ollama.example'))).toMatch(/host "local".*url/);
    expect(await reasonOf(GOOD.replace('http://ollama.example:11434', 'ollama.example:11434'))).toMatch(/host "local".*url/);
  });

  it('refuses an unknown provider, and a name of the wrong form', async () => {
    expect(await reasonOf(GOOD.replace('provider: anthropic', 'provider: acme'))).toMatch(/provider/);
    expect(await reasonOf(GOOD.replace('  chat:', '  Chat Model:'))).toMatch(/name/);
    expect(await reasonOf(GOOD.replace('  local:', '  LOCAL 1:').replace(/host: local/g, 'host: LOCAL 1'))).toMatch(/name/);
  });

  it('refuses an anchor, an alias, a tag and a second document', async () => {
    expect(await reasonOf(GOOD.replace('chat:   {', 'chat: &c {'))).toMatch(/anchor/);
    expect(await reasonOf(GOOD.replace('chat:   {', 'chat: &c {').replace(/vision: \{[^}]*\}/, 'vision: *c'))).toMatch(/anchor|alias/);
    expect(await reasonOf(GOOD.replace('"alpha9:1b"', '!!str "alpha9:1b"'))).toMatch(/tag/);
    expect(await reasonOf(`${GOOD}---\nschema: 1\n`)).toMatch(/one document/);
  });

  it('refuses a duplicate key', async () => {
    expect(await reasonOf(`${GOOD}schema: 1\n`)).toMatch(/YAML/);
  });
});

describe('resolveRole', () => {
  it('gives the model, the context length and the host of a role', async () => {
    const f = await parseModelsFile(GOOD, 'X:/models.yaml');
    expect(resolveRole(f, 'vision')).toEqual({
      path: 'X:/models.yaml',
      role: 'vision',
      model: 'beta7-mix:latest',
      num_ctx: 8192,
      host: { name: 'local', provider: 'ollama', url: 'http://ollama.example:11434' },
    });
    expect(resolveRole(f, 'review')).toEqual({
      path: 'X:/models.yaml',
      role: 'review',
      model: 'claude-test-1',
      host: { name: 'cloud', provider: 'anthropic' },
    });
  });

  it('lets a variable of the tool replace the model and the context length, and counts a blank value as absent', async () => {
    const f = await parseModelsFile(GOOD, 'X:/models.yaml');
    const r = resolveRole(f, 'vision', { model: ' other:1 ', num_ctx: '4096' });
    expect(r.model).toBe('other:1');
    expect(r.num_ctx).toBe(4096);
    expect(resolveRole(f, 'vision', { model: '  ', num_ctx: '' }).model).toBe('beta7-mix:latest');
    expect(() => resolveRole(f, 'vision', { num_ctx: 'many' })).toThrow(/num_ctx/);
  });

  it('names the path and the roles that the file holds when a role is missing', async () => {
    const f = await parseModelsFile(GOOD, 'X:/models.yaml');
    try {
      resolveRole(f, 'sort');
      throw new Error('the role was found');
    } catch (err) {
      expect(err).toBeInstanceOf(ModelsFileError);
      expect((err as ModelsFileError).path).toBe('X:/models.yaml');
      expect((err as ModelsFileError).reason).toMatch(/role "sort"/);
      expect((err as ModelsFileError).reason).toMatch(/chat, review, vision/);
    }
  });

  it('does not find a role that is a property of every object', async () => {
    const f = await parseModelsFile(GOOD, 'X:/models.yaml');
    for (const name of ['toString', 'constructor', '__proto__', 'hasOwnProperty']) {
      expect(() => resolveRole(f, name), name).toThrow(new RegExp(`role "${name}" is not in the file.*chat, review, vision`));
    }
  });
});

describe('assertEmbedModel', () => {
  it('passes on the same model and refuses another, with both names', async () => {
    const f = await parseModelsFile(GOOD.replace('vision:', 'embed: '), 'X:/models.yaml');
    const embed = resolveRole(f, 'embed');
    assertEmbedModel(embed, 'beta7-mix:latest');
    assertEmbedModel(embed, ' beta7-mix:latest ');
    expect(() => assertEmbedModel(embed, 'other-embed:1')).toThrow(/beta7-mix:latest.*other-embed:1|other-embed:1.*beta7-mix:latest/);
    expect(() => assertEmbedModel(embed, '  ')).toThrow(/index/);
  });
});

describe('the path of the file', () => {
  it('is the file that ships in the package root when the variable is absent or blank', () => {
    const shipped = shippedModelsPath();
    expect(shipped.replace(/\\/g, '/')).toMatch(/\/models\.yaml$/);
    expect(modelsPath({})).toBe(shipped);
    expect(modelsPath({ [MODELS_FILE_ENV]: '' })).toBe(shipped);
    expect(modelsPath({ [MODELS_FILE_ENV]: '   ' })).toBe(shipped);
  });

  it('is the value of UPT_MODELS_FILE when it is not blank', () => {
    expect(MODELS_FILE_ENV).toBe('UPT_MODELS_FILE');
    expect(modelsPath({ UPT_MODELS_FILE: ' X:/m.yaml ' })).toBe('X:/m.yaml');
  });
});

describe('readModelsFile and loadRole', () => {
  it('read the file at each call, so an edit is seen at once', async () => {
    const dir = tempDir('upt-models-');
    const path = join(dir, 'models.yaml');
    writeFileSync(path, GOOD);
    expect((await readModelsFile(path)).roles['chat']?.model).toBe('alpha9:1b');
    expect((await loadRole('chat', {}, { UPT_MODELS_FILE: path })).model).toBe('alpha9:1b');
    writeFileSync(path, GOOD.replace('alpha9:1b', 'gamma3:2b'));
    expect((await loadRole('chat', {}, { UPT_MODELS_FILE: path })).model).toBe('gamma3:2b');
  });

  it('fail with the path of a missing file', async () => {
    const dir = tempDir('upt-models-');
    const missing = join(dir, 'none.yaml');
    await expect(readModelsFile(missing)).rejects.toMatchObject({ name: 'ModelsFileError', path: missing });
    await expect(readModelsFile(missing)).rejects.toThrow(/cannot read the file \(ENOENT\)/);
    await expect(loadRole('chat', {}, { UPT_MODELS_FILE: missing })).rejects.toThrow(missing);
  });

  it('fail with the path of a file that cannot be read as text', async () => {
    const dir = tempDir('upt-models-');
    const folder = join(dir, 'a-folder');
    mkdirSync(folder);
    await expect(readModelsFile(folder)).rejects.toMatchObject({ name: 'ModelsFileError', path: folder });
  });

  it('fail with the path of an invalid file, and a role that the file lacks', async () => {
    const dir = tempDir('upt-models-');
    const bad = join(dir, 'bad.yaml');
    writeFileSync(bad, 'schema: 9\n');
    await expect(loadRole('chat', {}, { UPT_MODELS_FILE: bad })).rejects.toThrow(new RegExp(bad.replace(/[\\^$.*+?()[\]{}|]/g, '\\$&')));
    const good = join(dir, 'good.yaml');
    writeFileSync(good, GOOD);
    await expect(loadRole('embed', {}, { UPT_MODELS_FILE: good })).rejects.toThrow(/role "embed" is not in the file. The file holds: chat, review, vision/);
  });
});

describe('the shipped models.yaml', () => {
  it('is a valid file with the embed role and the benchmark role', async () => {
    const f = await readModelsFile(shippedModelsPath());
    const embed = resolveRole(f, EMBED_ROLE);
    // The shipped values keep the behavior of the versions before the models file.
    expect(embed).toMatchObject({ model: 'qwen3-embedding:0.6b', host: { provider: 'ollama', url: 'http://127.0.0.1:11434' } });
    expect(embed.num_ctx).toBeGreaterThan(0);
    const benchmark = resolveRole(f, BENCHMARK_MODEL_ROLE);
    expect(benchmark.host.provider).toBe('anthropic');
    expect(benchmark.model.trim()).not.toBe('');
    expect(Object.keys(f.roles).sort()).toEqual([BENCHMARK_MODEL_ROLE, EMBED_ROLE]);
  });
});
