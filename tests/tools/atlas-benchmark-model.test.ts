/**
 * The model of the atlas benchmark runner comes from the `benchmark-model` role of the models file.
 *
 * No test here can start `claude` or reach a model service. A test that starts the runner script
 * gives the child environment an empty `PATH` first, and proves that `claude` cannot start there.
 */
import { spawnSync, type SpawnSyncReturns } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { describe, expect, it } from 'vitest';
import { loadBenchmarkModel } from '../../scripts/atlas-benchmark-models.mjs';
import { BENCHMARK_MODEL_ROLE, readModelsFile, shippedModelsPath } from '../../src/core/models-file.js';
import { tempDir } from '../helpers/tmp.js';

const SCRIPT = resolve(dirname(fileURLToPath(import.meta.url)), '../../scripts/atlas-benchmark-models.mjs');

/** The text of a models file with one benchmark-model role. */
function modelsText(model: string): string {
  return `schema: 1
hosts:
  cloud: { provider: anthropic }
roles:
  ${BENCHMARK_MODEL_ROLE}: { model: "${model}", host: cloud }
`;
}

/** Write a models file with that model and return its path. */
function modelsFile(model: string): string {
  const path = join(tempDir('upt-bench-'), 'models.yaml');
  writeFileSync(path, modelsText(model));
  return path;
}

/** A folder with no program in it. A child that has it as `PATH` finds no program by name. */
const EMPTY_PATH_DIR = tempDir('upt-bench-path-');

/** The environment of a spawned runner: the parent's, with `PATH` set to an empty folder, plus `extra`. */
function noPathEnv(extra: Record<string, string>): NodeJS.ProcessEnv {
  const env: NodeJS.ProcessEnv = {};
  for (const [key, value] of Object.entries(process.env)) {
    if (key.toUpperCase() !== 'PATH') env[key] = value;
  }
  return { ...env, PATH: EMPTY_PATH_DIR, ...extra };
}

/** True when the program `claude` cannot start in `env`. The probe asks for no model. */
function claudeCannotStart(env: NodeJS.ProcessEnv): boolean {
  const probe = spawnSync('claude', ['--version'], { env, encoding: 'utf8' });
  return (probe.error as NodeJS.ErrnoException | undefined)?.code === 'ENOENT';
}

/**
 * Run the runner script with no way to start `claude`. The helper proves that first: when `claude`
 * could start in the stripped environment, it throws and the script does not run.
 */
function runRunner(args: string[], extra: Record<string, string>): SpawnSyncReturns<string> {
  const env = noPathEnv(extra);
  if (!claudeCannotStart(env)) throw new Error('claude can start in the stripped environment: the runner is not started');
  return spawnSync(process.execPath, [SCRIPT, ...args], { env, encoding: 'utf8' });
}

describe('loadBenchmarkModel', () => {
  it('gives the model of the benchmark-model role of the file that UPT_MODELS_FILE names', async () => {
    expect(await loadBenchmarkModel({ UPT_MODELS_FILE: modelsFile('test-bench:1') })).toBe('test-bench:1');
  });

  it('reads the file at each call', async () => {
    const path = modelsFile('first-bench:1');
    expect(await loadBenchmarkModel({ UPT_MODELS_FILE: path })).toBe('first-bench:1');
    writeFileSync(path, modelsText('second-bench:2'));
    expect(await loadBenchmarkModel({ UPT_MODELS_FILE: path })).toBe('second-bench:2');
  });

  it('reads the shipped file when the variable is absent or blank', async () => {
    const shipped = (await readModelsFile(shippedModelsPath())).roles[BENCHMARK_MODEL_ROLE]!.model;
    expect(await loadBenchmarkModel({})).toBe(shipped);
    expect(await loadBenchmarkModel({ UPT_MODELS_FILE: '  ' })).toBe(shipped);
  });

  it('fails with the path of a missing file, and with the roles of a file that lacks the role', async () => {
    const missing = join(tempDir('upt-bench-'), 'none.yaml');
    await expect(loadBenchmarkModel({ UPT_MODELS_FILE: missing })).rejects.toThrow(missing);
    const other = join(tempDir('upt-bench-'), 'models.yaml');
    writeFileSync(other, 'schema: 1\nhosts:\n  cloud: { provider: anthropic }\nroles:\n  other: { model: "x-other:1", host: cloud }\n');
    await expect(loadBenchmarkModel({ UPT_MODELS_FILE: other })).rejects.toThrow(
      /role "benchmark-model" is not in the file. The file holds: other/,
    );
  });
});

describe('the runner script', () => {
  it('CONTROL: with no PATH, claude cannot start; with the PATH of this process it can be found or not, and the probe says which', () => {
    expect(claudeCannotStart(noPathEnv({}))).toBe(true);
    // The probe must be able to say "can start": a program that exists answers false.
    const probe = spawnSync(process.execPath, ['--version'], { env: noPathEnv({}), encoding: 'utf8' });
    expect(probe.error).toBeUndefined();
    expect(probe.status).toBe(0);
  });

  it('does not read the file, and starts no stage, when it is imported', () => {
    const missing = join(tempDir('upt-bench-'), 'none.yaml');
    const env = noPathEnv({ UPT_MODELS_FILE: missing });
    expect(claudeCannotStart(env)).toBe(true);
    const url = pathToFileURL(SCRIPT).href;
    const result = spawnSync(process.execPath, ['--input-type=module', '-e', `await import(${JSON.stringify(url)});`], { env, encoding: 'utf8' });
    expect(result.stderr).toBe('');
    expect(result.status).toBe(0);
  });

  it('refuses an unknown stage before it reads the file', () => {
    const missing = join(tempDir('upt-bench-'), 'none.yaml');
    const result = runRunner(['nonsense'], { UPT_MODELS_FILE: missing });
    expect(result.status).toBe(2);
    expect(result.stderr).toContain('usage:');
    expect(result.stderr).not.toContain(missing);
  });

  it('names the path of a missing file and stops before it starts any model, for a known stage', () => {
    const missing = join(tempDir('upt-bench-'), 'none.yaml');
    const result = runRunner(['rate'], { UPT_MODELS_FILE: missing, UPT_BENCH_ISO_CWD: join(tempDir('upt-bench-'), 'iso') });
    expect(result.status).not.toBe(0);
    expect(result.stderr).toContain(missing);
    // A stage that had started a model would fail with the spawn error instead.
    expect(result.stderr).not.toMatch(/spawn claude/);
  });
});
