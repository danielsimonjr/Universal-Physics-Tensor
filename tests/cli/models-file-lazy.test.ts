/**
 * The models file is read only where a model is needed. The YAML parser loads only then.
 *
 * Every other command, and the import of the library, resolves no YAML module and reads no models
 * file. Each test spawns Node with a module resolve hook that logs every resolved URL. A control
 * proves that the hook sees the parser when a command does read the file. No test reaches a
 * model host: the one command that reads the file is `upt help retrieve`, which sends no request.
 */
import '../helpers/dist.js';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join, resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { tempDir } from '../helpers/tmp.js';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const bin = join(root, 'bin/upt.mjs');

/** A resolved URL that belongs to the `yaml` package. */
const isYamlUrl = (url: string): boolean => /\/node_modules\/yaml\//.test(url);

interface Run {
  readonly status: number | null;
  readonly stdout: string;
  readonly stderr: string;
  readonly urls: readonly string[];
}

/** Run Node with a resolve hook that logs every resolved URL, and return the log with the output. */
function spawnWithResolveLog(args: string[], env: Record<string, string>): Run {
  const dir = tempDir('upt-lazy-');
  const log = join(dir, 'urls.txt');
  writeFileSync(
    join(dir, 'hook.mjs'),
    `import { appendFileSync } from 'node:fs';
export async function resolve(specifier, context, nextResolve) {
  const result = await nextResolve(specifier, context);
  appendFileSync(${JSON.stringify(log)}, result.url + '\\n');
  return result;
}
`,
  );
  writeFileSync(
    join(dir, 'register.mjs'),
    `import { register } from 'node:module';
import { pathToFileURL } from 'node:url';
register(${JSON.stringify(pathToFileURL(join(dir, 'hook.mjs')).href)});
`,
  );
  const result = spawnSync(process.execPath, ['--import', pathToFileURL(join(dir, 'register.mjs')).href, ...args], {
    encoding: 'utf8',
    cwd: root,
    env: { ...process.env, ...env },
  });
  const urls = existsSync(log) ? readFileSync(log, 'utf8').split('\n').filter((l) => l !== '') : [];
  return { status: result.status, stdout: result.stdout, stderr: result.stderr, urls };
}

/** A path that names no file: a command that reads it fails with this path in its text. */
function missingFile(): string {
  return join(tempDir('upt-lazy-'), 'no-such-models.yaml');
}

describe('the YAML parser and the models file stay unused outside a model command', () => {
  it('CONTROL: a command that reads the file does resolve the parser, and prints the path of the file', () => {
    const path = join(tempDir('upt-lazy-'), 'models.yaml');
    writeFileSync(
      path,
      'schema: 1\nhosts:\n  local: { provider: ollama, url: "http://127.0.0.1:1" }\nroles:\n  embed: { model: "control-embed:1b", num_ctx: 8192, host: local }\n',
    );
    const run = spawnWithResolveLog([bin, 'help', 'retrieve'], { UPT_MODELS_FILE: path });
    expect(run.status, run.stderr).toBe(0);
    expect(run.urls.some(isYamlUrl)).toBe(true);
    expect(run.stdout).toContain('control-embed:1b');
  });

  const missing = missingFile();
  const commands: [string, string[]][] = [
    ['upt --help', ['--help']],
    ['upt help', ['help']],
    ['upt version', ['version']],
    ['upt help eval', ['help', 'eval']],
    ['upt eval "2*3"', ['eval', '2*3']],
    ['upt retrieve mass (no --embed)', ['retrieve', 'mass']],
    ['upt retrieve mass --embed-backend=ollama (no --embed)', ['retrieve', 'mass', '--embed-backend=ollama']],
  ];
  for (const [title, args] of commands) {
    it(`${title} resolves no YAML module and does not read the file`, () => {
      const run = spawnWithResolveLog([bin, ...args], { UPT_MODELS_FILE: missing });
      expect(run.status, run.stderr).toBe(0);
      expect(run.urls.length).toBeGreaterThan(0);
      expect(run.urls.filter(isYamlUrl)).toEqual([]);
      expect(run.stdout + run.stderr).not.toContain(missing);
    });
  }

  it('the import of the library resolves no YAML module and does not read the file', () => {
    const entry = pathToFileURL(join(root, 'dist/index.js')).href;
    const run = spawnWithResolveLog(['--input-type=module', '-e', `await import(${JSON.stringify(entry)});`], {
      UPT_MODELS_FILE: missing,
    });
    expect(run.status, run.stderr).toBe(0);
    expect(run.urls.some((u) => u.endsWith('/dist/index.js'))).toBe(true);
    expect(run.urls.filter(isYamlUrl)).toEqual([]);
    expect(run.stderr).not.toContain(missing);
  });

  it('the import of the atlas subpath resolves no YAML module', () => {
    const entry = pathToFileURL(join(root, 'dist/atlas/index.js')).href;
    const run = spawnWithResolveLog(['--input-type=module', '-e', `await import(${JSON.stringify(entry)});`], {
      UPT_MODELS_FILE: missing,
    });
    expect(run.status, run.stderr).toBe(0);
    expect(run.urls.filter(isYamlUrl)).toEqual([]);
  });
});
