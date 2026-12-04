/**
 * The guard: no source file holds a model name. `models.yaml` is the only place that names a model.
 *
 * Scope: `src/`, `scripts/` and `tools/`. Tests, fixtures and docs are out of the scan: they
 * record which models produced a published result, and that record is evidence.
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
import { modelNameHits, scan, sourceFiles, type Allow } from '../helpers/model-names.js';
import { tempDir } from '../helpers/tmp.js';

/** The Hugging Face id of the ONNX default model. */
const ONNX_ID = 'onnx-community/Qwen3-Embedding-0.6B-ONNX';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../..');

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

describe('no source file holds a model name', () => {
  it('holds none in src/, scripts/ or tools/, apart from the allow entries', async () => {
    const values = await shippedValues();
    expect(values.length).toBeGreaterThan(1);
    const files = sourceFiles(['src', 'scripts', 'tools'].map((d) => join(ROOT, d)));
    expect(files.length).toBeGreaterThan(100);
    expect(scan(files, [...values, ...UNMOVED_VALUES], ROOT, ALLOW)).toEqual([]);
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
