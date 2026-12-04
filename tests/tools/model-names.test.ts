/**
 * The guard: no source file holds a model name. `models.yaml` is the only place that names a model.
 *
 * Scope: every top-level folder of the package and every top-level source file, apart from the
 * named exclusions (`EXCLUDED_ROOTS`). A new code folder is read with no change to this test. The
 * scan fails when a required root is missing or holds no source file, and when it reads fewer
 * files than the floor, so a scan that stops reading a folder cannot pass.
 *
 * The matcher finds shapes, so a new model family is found without a change to this test. It also
 * finds each model value and each server address of the shipped `models.yaml`. An allow entry
 * names a file, the text that may stand there, and the reason.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { readModelsFile, shippedModelsPath } from '../../src/core/models-file.js';
import { modelNameHits, scan, scanPackage, sourceFiles, type Allow, type PackageGuard } from '../helpers/model-names.js';
import { tempDir } from '../helpers/tmp.js';

/** The Hugging Face id of the ONNX default model. */
const ONNX_ID = 'onnx-community/Qwen3-Embedding-0.6B-ONNX';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../..');

/**
 * The top-level folders that the guard does not read, each with the reason. Every other folder is
 * read. A folder whose name starts with a dot is not read either. It holds version-control, CI or
 * tool state (`.git`, `.github`, `.githooks`, `.lake`), and a tool cache can hold a whole copy of
 * this tree. `sourceFiles` also skips a folder named `node_modules` or `dist` at every depth below
 * a root. `lean`, `formal`, `data`, `bench`, `examples`, `cli` and `bin` are not here: a model name
 * in code there has no reason to stand, and a folder with no source file costs nothing to read.
 */
const EXCLUDED_ROOTS: Readonly<Record<string, string>> = {
  node_modules: 'Installed dependencies. They are not code of this package.',
  dist: 'Compiler output of src/, ignored by git. The guard reads the source that makes it.',
  tests: 'Tests and fixtures record which models produced a published result. That record is evidence.',
  docs: 'Prose and research records. They name the models behind a result, and that name is evidence. The folder holds no source file today.',
  coverage: 'Output of `vitest --coverage`, ignored by git. It is generated, not written.',
  'scratch.tmp': 'Scratch folder inside a worktree, ignored by git. It is not part of the package.',
};

/**
 * The roots that must exist and hold a source file. The scan fails when one is missing or empty:
 * a scan that lost one of them would pass without reading it. `bin` is the CLI shim.
 */
const REQUIRED_ROOTS: readonly string[] = ['src', 'scripts', 'tools', 'bin'];

/** The package guard. The floor is set below the count that the scan reads on this tree. */
const GUARD: PackageGuard = { excluded: EXCLUDED_ROOTS, required: REQUIRED_ROOTS, floor: 400 };

/**
 * Model names that stay in the source on purpose and that no shape finds: the guard scans for
 * them as exact values. The models file does not hold them yet (see the allow entries).
 */
const UNMOVED_VALUES: readonly string[] = [ONNX_ID];

/** The hits that the guard accepts. Each entry has a reason. */
const ALLOW: readonly Allow[] = [
  {
    file: 'src/atlas/benchmark/onnx-embedder.ts',
    text: ONNX_ID,
    reason:
      'The default of the in-process ONNX embedder is a Hugging Face model id, not an Ollama tag. The models file holds one embed role on an ollama host, so this id is not in it yet. It leaves the source when the models file holds a role for the ONNX backend.',
  },
  {
    file: 'src/cli/commands/retrieve.ts',
    text: ONNX_ID,
    reason:
      'The same ONNX default, as the CLI shows it. A test binds it to the embedder constant. It leaves the source when the models file holds a role for the ONNX backend.',
  },
  {
    file: 'scripts/atlas-benchmark-assemble.mjs',
    text: 'claude-fable-5-1',
    reason:
      'A provenance record: it names the model that wrote the frozen benchmark set. No code calls a model with it. A later edit of models.yaml must not rewrite it.',
  },
  {
    file: 'tools/criterion3-study/embedding.ts',
    text: 'http://localhost:11434',
    reason:
      'A pinned code blob of pre-registration Amendment 11. An edit breaks the pin that the scorer checks. The model of that tool comes from the required --model flag.',
  },
  {
    file: 'tools/criterion3-study/embedding.ts',
    text: '0.0.0.0:11434',
    reason: 'A comment in the same pinned blob. It names the bind address of the server, not a default of this tool.',
  },
  {
    file: 'tools/criterion3-study/run.ts',
    text: 'claude-opus-5-5',
    reason: 'A pinned code blob of Amendment 11. The string records which model labeled the frozen truth sets. It is provenance.',
  },
  {
    file: 'src/cli/commands/_atlas-map.ts',
    text: 'stroke-width:2px',
    reason: 'Mermaid style text: a CSS property and a length. It is not a model tag.',
  },
  {
    file: 'tools/compress-for-context/compress-for-context.ts',
    text: 'GPT-style',
    reason: 'A comment that names a tokenizer family in prose. It is not a model name that the code uses.',
  },
  {
    file: 'tools/formalref-axiom-gate/gate.ts',
    text: 'lean4:v4.34.0',
    reason: 'A comment that quotes a Lean toolchain version. It is not a model tag.',
  },
];

/** The model names and the server addresses of the shipped models file. */
async function shippedValues(): Promise<string[]> {
  const file = await readModelsFile(shippedModelsPath());
  const models = Object.values(file.roles).map((r) => r.model);
  const urls = Object.values(file.hosts).flatMap((h) => (h.url === undefined ? [] : [h.url]));
  return [...models, ...urls];
}

describe('the matcher', () => {
  it('finds a model family that no list names', () => {
    for (const text of ['phi4:14b', 'mistral-nemo:12b', 'llama3.2:3b', 'x = "granite3.3:8b"', 'zorblax9:7b']) {
      expect(modelNameHits(text), text).not.toEqual([]);
    }
  });

  it('finds a hosted model name', () => {
    for (const text of ['o3', 'o4-mini', 'gpt-5', 'gemini-3-pro', 'claude-opus-5-5']) {
      expect(modelNameHits(text), text).not.toEqual([]);
    }
  });

  it('finds a value of the models file, and the port of a model server', () => {
    expect(modelNameHits('const m = "my-private-model";', ['my-private-model'])).toEqual(['my-private-model']);
    expect(modelNameHits("'http://127.0.0.1:11434'")).toEqual([':11434']);
  });

  it('does not flag ordinary code, a line number, a ratio, a style length or a hex digest', () => {
    for (const text of [
      "import { x } from 'node:fs';",
      'const url = "http://example.test/a";',
      'localhost:8080',
      'a ? b : c',
      'type T = { a: string; b: number }',
      'case 1: return x;',
      'for (let o = 0; o < n; o++)',
      'see tensor.ts:48-58',
      '--tolerance=phase:0.1',
      "classDef x stroke-dasharray:4 3",
      "'ab-wave-dalembert': 'c7b428505dd6cd433c11fff98417a24dc16d111434c3e52232588034d9a69ce5',",
    ]) {
      expect(modelNameHits(text), text).toEqual([]);
    }
  });
});

describe('the scan', () => {
  it('fails on a source file that holds a family that no list names (mutation case)', () => {
    const dir = tempDir('upt-guard-');
    const file = join(dir, 'sample.ts');
    writeFileSync(file, 'const a = 1;\nconst m = "zorblax9:7b";\n');
    const found = scan(sourceFiles([dir]), [], dir);
    expect(found).toHaveLength(1);
    expect(found[0]).toContain('sample.ts:2');
  });

  it('accepts a hit with an allow entry for that file and that text, and for no other file', () => {
    const dir = tempDir('upt-guard-');
    writeFileSync(join(dir, 'sample.ts'), 'const m = "zorblax9:7b";\n');
    const entry = { file: 'sample.ts', text: 'zorblax9:7b', reason: 'a control' };
    expect(scan(sourceFiles([dir]), [], dir, [entry])).toEqual([]);
    expect(scan(sourceFiles([dir]), [], dir, [{ ...entry, file: 'other.ts' }])).toHaveLength(1);
    expect(scan(sourceFiles([dir]), [], dir, [{ ...entry, text: 'zorblax9:8b' }])).toHaveLength(1);
  });

  it('does not read a folder named node_modules or dist', () => {
    const dir = tempDir('upt-guard-');
    for (const folder of ['node_modules', 'dist']) {
      mkdirSync(join(dir, folder));
      writeFileSync(join(dir, folder, 'inner.ts'), 'const m = "zorblax9:7b";\n');
    }
    writeFileSync(join(dir, 'kept.ts'), 'const a = 1;\n');
    expect(sourceFiles([dir]).map((f) => f.split(/[\\/]/).pop())).toEqual(['kept.ts']);
  });
});

/** A package tree in a temp dir. `files` maps a path below the package root to the text of the file. */
function packageTree(files: Readonly<Record<string, string>>): string {
  const dir = tempDir('upt-guard-');
  for (const [path, text] of Object.entries(files)) {
    mkdirSync(join(dir, dirname(path)), { recursive: true });
    writeFileSync(join(dir, path), text);
  }
  return dir;
}

const CLEAN = 'const a = 1;\n';
const HIT = 'const m = "zorblax9:7b";\n';
/** One clean source file in each required root. */
const CODE_ROOTS: Readonly<Record<string, string>> = {
  'src/a.ts': CLEAN,
  'scripts/b.mjs': CLEAN,
  'tools/c.ts': CLEAN,
  'bin/d.mjs': CLEAN,
};
/** The guard of the real tree, with a floor that fits the four-file control package. */
const CONTROL_GUARD: PackageGuard = { ...GUARD, floor: 4 };

describe('the scan of the package', () => {
  it('reports nothing for a package whose required roots each hold a clean source file', () => {
    expect(scanPackage(packageTree(CODE_ROOTS), CONTROL_GUARD, [], [])).toEqual([]);
  });

  it.each(REQUIRED_ROOTS)('fails when the required root %s is missing (mutation case)', (root) => {
    const without = Object.fromEntries(Object.entries(CODE_ROOTS).filter(([path]) => !path.startsWith(`${root}/`)));
    const problems = scanPackage(packageTree(without), { ...CONTROL_GUARD, floor: 0 }, [], []);
    expect(problems).toEqual([expect.stringContaining(`required root ${root}/`)]);
  });

  it('fails when a required root holds no source file', () => {
    const emptied = {
      ...Object.fromEntries(Object.entries(CODE_ROOTS).filter(([path]) => !path.startsWith('tools/'))),
      'tools/README.md': '# tools\n',
    };
    const problems = scanPackage(packageTree(emptied), { ...CONTROL_GUARD, floor: 0 }, [], []);
    expect(problems).toEqual([expect.stringContaining('required root tools/ holds no source file')]);
  });

  it('fails when a required root is named in the exclusions', () => {
    const guard = { ...CONTROL_GUARD, excluded: { ...EXCLUDED_ROOTS, tools: 'a control' }, floor: 0 };
    const problems = scanPackage(packageTree(CODE_ROOTS), guard, [], []);
    expect(problems).toEqual([expect.stringContaining('required root tools/')]);
  });

  it('fails when the scan reads fewer files than the floor', () => {
    const problems = scanPackage(packageTree(CODE_ROOTS), { ...CONTROL_GUARD, floor: 5 }, [], []);
    expect(problems).toEqual([expect.stringContaining('floor of 5')]);
  });

  it('reads a top-level folder that no list names', () => {
    const dir = packageTree({ ...CODE_ROOTS, 'brandnew/x.ts': HIT });
    const problems = scanPackage(dir, CONTROL_GUARD, [], []);
    expect(problems).toHaveLength(1);
    expect(problems[0]).toContain('brandnew/x.ts:1');
  });

  it('reads a source file at the package root', () => {
    const problems = scanPackage(packageTree({ ...CODE_ROOTS, 'root.config.ts': HIT }), CONTROL_GUARD, [], []);
    expect(problems).toHaveLength(1);
    expect(problems[0]).toContain('root.config.ts:1');
  });

  it('reads .mts and .cts files', () => {
    const dir = packageTree({ ...CODE_ROOTS, 'scripts/e.mts': HIT, 'tools/f.cts': HIT });
    expect(scanPackage(dir, { ...CONTROL_GUARD, floor: 6 }, [], [])).toHaveLength(2);
  });

  it('does not read an excluded folder or a folder whose name starts with a dot', () => {
    const dir = packageTree({
      ...CODE_ROOTS,
      'tests/x.ts': HIT,
      'docs/y.mjs': HIT,
      'coverage/z.js': HIT,
      'node_modules/n.js': HIT,
      'dist/m.mjs': HIT,
      '.cache/w.ts': HIT,
      '.github/v.mjs': HIT,
    });
    expect(scanPackage(dir, CONTROL_GUARD, [], [])).toEqual([]);
  });
});

describe('no source file holds a model name', () => {
  it('holds none in any code folder of the package, apart from the allow entries', async () => {
    const values = await shippedValues();
    expect(values.length).toBeGreaterThan(1);
    expect(scanPackage(ROOT, GUARD, [...values, ...UNMOVED_VALUES], ALLOW)).toEqual([]);
  });

  it('has an allow entry only where the text stands in a source file, and each entry has a reason', () => {
    for (const a of ALLOW) {
      expect(a.reason.trim().length, a.file).toBeGreaterThan(20);
      expect(readFileSync(join(ROOT, a.file), 'utf8'), `${a.file} holds ${a.text}`).toContain(a.text);
    }
  });

  it('reads the value of each role of the shipped models file in the scan', async () => {
    const values = await shippedValues();
    expect(values).toContain('qwen3-embedding:0.6b');
    expect(values).toContain('http://127.0.0.1:11434');
  });
});
