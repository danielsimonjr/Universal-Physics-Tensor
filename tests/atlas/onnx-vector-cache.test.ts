/**
 * The per-batch vector cache of the ONNX embedder. A fake library stands in for
 * transformers.js. Its vectors depend on every text of the batch, so a cache that
 * changes the batch composition returns wrong vectors and a test sees it.
 */
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, utimesSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import {
  ONNX_BATCH_SIZE,
  ONNX_EMBEDDING_MODEL,
  VECTOR_CACHE_ENV,
  VECTOR_CACHE_SUBDIR,
  onnxEmbedder,
  type OnnxEmbedderOptions,
  type TransformersLibrary,
} from '../../src/atlas/benchmark/onnx-embedder.js';

const WIDTH = 4;

/**
 * A fake library. Each vector folds in its own text and every text of its batch. The salt
 * stands for the weights of a model: two salts give two models that read the same texts
 * differently. The width is the length of each vector.
 */
function batchMateLibrary(version = '4.3.2', salt = '', width = WIDTH) {
  const counts = { loads: 0, batches: 0 };
  const lib: TransformersLibrary = {
    env: { version } as TransformersLibrary['env'],
    pipeline: async () => {
      counts.loads += 1;
      const extractor = async (texts: string[]) => {
        counts.batches += 1;
        const mates = texts.join('|');
        const rows = texts.map((t) => {
          let h = 0;
          for (const ch of `${salt}${t}#${mates}`) h = (h * 31 + ch.charCodeAt(0)) % 1_000_003;
          return [h / 1_000_003, 0.1, -0, t.length / 7, ...Array.from({ length: width - WIDTH }, () => 0.5)];
        });
        return { tolist: () => rows };
      };
      return Object.assign(extractor, { tokenizer: { padding_side: 'left' } });
    },
  };
  return { lib, counts };
}

const corpus = (n: number, tag = 'c') => Array.from({ length: n }, (_, i) => `${tag}${i} text of record ${i}`);

let root: string;
let saved: string | undefined;
beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), 'upt-vcache-'));
  // The model file the key stamps. Its size and time are part of the key.
  const onnx = join(root, ...ONNX_EMBEDDING_MODEL.split('/'), 'onnx');
  mkdirSync(onnx, { recursive: true });
  writeFileSync(join(onnx, 'model_fp16.onnx'), 'graph');
  saved = process.env[VECTOR_CACHE_ENV];
  delete process.env[VECTOR_CACHE_ENV];
});
afterEach(() => {
  rmSync(root, { recursive: true, force: true });
  if (saved === undefined) delete process.env[VECTOR_CACHE_ENV];
  else process.env[VECTOR_CACHE_ENV] = saved;
});

function embedder(lib: TransformersLibrary, extra: Partial<OnnxEmbedderOptions> = {}) {
  return onnxEmbedder({ loadLibrary: async () => lib, cacheDir: root, expectedDims: WIDTH, vectorCache: true, ...extra });
}

const cacheDir = () => join(root, VECTOR_CACHE_SUBDIR);
const vecFiles = () => (existsSync(cacheDir()) ? readdirSync(cacheDir()).filter((f) => f.endsWith('.vec')) : []);

describe('onnx vector cache', () => {
  it('names its constants', () => {
    expect(VECTOR_CACHE_ENV).toBe('UPT_VECTOR_CACHE');
    expect(VECTOR_CACHE_SUBDIR).toBe('.upt-vectors');
  });

  it('is off by default at library level: no file is written', async () => {
    const { lib } = batchMateLibrary();
    await onnxEmbedder({ loadLibrary: async () => lib, cacheDir: root, expectedDims: WIDTH })(['q', ...corpus(20)]);
    expect(existsSync(cacheDir())).toBe(false);
  });

  it('a second identical call does not load the model and returns the same vectors', async () => {
    const inputs = ['query', ...corpus(20)];
    const first = batchMateLibrary();
    const a = await embedder(first.lib)(inputs);
    expect(vecFiles()).toHaveLength(Math.ceil(inputs.length / ONNX_BATCH_SIZE));
    const second = batchMateLibrary();
    const events: string[] = [];
    const b = await embedder(second.lib, { onCacheEvent: (e) => events.push(e.kind) })(inputs);
    expect(second.counts.loads).toBe(0);
    expect(b).toEqual(a);
    expect(events.every((k) => k === 'hit')).toBe(true);
  });

  it('a shifted corpus gives the vectors of a fresh run, not of the stored batches', async () => {
    await embedder(batchMateLibrary().lib)(['query', ...corpus(20)]);
    const shifted = ['query', 'inserted record', ...corpus(20)];
    const cached = await embedder(batchMateLibrary().lib)(shifted);
    const fresh = await onnxEmbedder({ loadLibrary: async () => batchMateLibrary().lib, cacheDir: root, expectedDims: WIDTH })(shifted);
    expect(cached).toEqual(fresh);
  });

  it('a new query embeds only the first batch', async () => {
    await embedder(batchMateLibrary().lib)(['query one', ...corpus(20)]);
    const next = batchMateLibrary();
    const inputs = ['query two', ...corpus(20)];
    const out = await embedder(next.lib)(inputs);
    expect(next.counts.batches).toBe(1);
    const fresh = await onnxEmbedder({ loadLibrary: async () => batchMateLibrary().lib, cacheDir: root, expectedDims: WIDTH })(inputs);
    expect(out).toEqual(fresh);
  });

  it('another dtype, library version or model file is a miss', async () => {
    const inputs = ['query', ...corpus(10)];
    await embedder(batchMateLibrary().lib)(inputs);
    const otherDtype = batchMateLibrary();
    await embedder(otherDtype.lib, { dtype: 'q8' })(inputs);
    expect(otherDtype.counts.loads).toBe(1);
    const version = batchMateLibrary('4.3.3');
    await embedder(version.lib)(inputs);
    expect(version.counts.loads).toBe(1);
    writeFileSync(join(root, ...ONNX_EMBEDDING_MODEL.split('/'), 'onnx', 'model_fp16.onnx'), 'a replaced graph');
    // The same version as the last write, so only the model file differs.
    const replaced = batchMateLibrary('4.3.3');
    await embedder(replaced.lib)(inputs);
    expect(replaced.counts.loads).toBe(1);
  });

  it('a truncated or foreign file is re-embedded and repaired, not thrown', async () => {
    const inputs = ['query', ...corpus(3)];
    const a = await embedder(batchMateLibrary().lib)(inputs);
    const [file] = vecFiles();
    const path = join(cacheDir(), file!);
    writeFileSync(path, readFileSync(path).subarray(0, 20));
    const again = batchMateLibrary();
    expect(await embedder(again.lib)(inputs)).toEqual(a);
    expect(again.counts.loads).toBe(1);
    writeFileSync(path, Buffer.concat([readFileSync(path), Buffer.alloc(8)]));
    const longer = batchMateLibrary();
    expect(await embedder(longer.lib)(inputs)).toEqual(a);
    expect(longer.counts.loads).toBe(1);
    writeFileSync(path, Buffer.from('not a vector file at all'));
    expect(await embedder(batchMateLibrary().lib)(inputs)).toEqual(a);
    const healed = batchMateLibrary();
    await embedder(healed.lib)(inputs);
    expect(healed.counts.loads).toBe(0);
  });

  it('stores numbers exactly, including -0 and values that are not float32', async () => {
    const inputs = ['q'];
    const a = await embedder(batchMateLibrary().lib)(inputs);
    const b = await embedder(batchMateLibrary().lib)(inputs);
    expect(Object.is(b[0]![2], -0)).toBe(true);
    expect(b[0]![1]).toBe(0.1);
    expect(b).toEqual(a);
  });

  it('reads the location from UPT_VECTOR_CACHE, and an all-hit run returns vectors when the library cannot load', async () => {
    const dir = join(root, 'elsewhere');
    process.env[VECTOR_CACHE_ENV] = dir;
    const inputs = ['query', ...corpus(9)];
    const a = await embedder(batchMateLibrary().lib)(inputs);
    expect(readdirSync(dir).filter((f) => f.endsWith('.vec')).length).toBeGreaterThan(0);
    let imported = 0;
    const b = await onnxEmbedder({
      loadLibrary: async () => {
        imported += 1;
        throw new Error('no library');
      },
      cacheDir: root,
      expectedDims: WIDTH,
      vectorCache: true,
    })(inputs);
    // The library is tried once for its version. It fails, so the version is not checked.
    expect(imported).toBe(1);
    expect(b).toEqual(a);
  });

  it('a location that is a file is a loud error', async () => {
    const file = join(root, 'a-file');
    writeFileSync(file, 'x');
    await expect(embedder(batchMateLibrary().lib, { vectorCacheDir: file })(['q'])).rejects.toMatchObject({ reason: 'session-failed' });
  });

  it('a file with a wrong row count, a non-finite value or a wrong width is a miss', async () => {
    const inputs = ['query', ...corpus(3)];
    const a = await embedder(batchMateLibrary().lib)(inputs);
    const [file] = vecFiles();
    const path = join(cacheDir(), file!);
    const good = readFileSync(path);
    const rows = good.readUInt32LE(4);
    const dataAt = good.length - rows * WIDTH * 8;
    const damage: ((b: Buffer) => void)[] = [
      (b) => b.writeUInt32LE(rows + 1, 4),
      (b) => b.writeDoubleLE(Number.NaN, dataAt),
      (b) => b.writeDoubleLE(Number.POSITIVE_INFINITY, dataAt + 8),
    ];
    for (const hurt of damage) {
      const bad = Buffer.from(good);
      hurt(bad);
      writeFileSync(path, bad);
      const again = batchMateLibrary();
      expect(await embedder(again.lib)(inputs)).toEqual(a);
      expect(again.counts.loads).toBe(1);
    }
    const wider = batchMateLibrary();
    await embedder(wider.lib, { expectedDims: WIDTH + 1 })(inputs).catch(() => undefined);
    expect(wider.counts.loads).toBe(1);
  });

  it('a short last batch and a query-only input hit on the second run', async () => {
    for (const inputs of [['query', ...corpus(10)], ['only a query']]) {
      const a = await embedder(batchMateLibrary().lib)(inputs);
      const again = batchMateLibrary();
      expect(await embedder(again.lib)(inputs)).toEqual(a);
      expect(again.counts.loads).toBe(0);
    }
  });

  it('a first run with no library still refuses as library-not-installed', async () => {
    process.env[VECTOR_CACHE_ENV] = join(root, 'elsewhere');
    const run = onnxEmbedder({
      loadLibrary: async () => {
        throw Object.assign(new Error("Cannot find package '@huggingface/transformers'"), { code: 'ERR_MODULE_NOT_FOUND' });
      },
      cacheDir: root,
      expectedDims: WIDTH,
      vectorCache: true,
    });
    await expect(run(['q'])).rejects.toMatchObject({ reason: 'library-not-installed' });
  });

  it('a write that fails is an event per batch, and the vectors still return', async () => {
    const dir = join(root, 'ro');
    const inputs = ['query', ...corpus(9)];
    const events: { kind: string; batch: number }[] = [];
    const out = await embedder(batchMateLibrary().lib, { vectorCacheDir: dir })(inputs);
    expect(out).toHaveLength(inputs.length);
    // A directory at each .vec name makes the read a miss and the rename fail, on every platform.
    for (const f of readdirSync(dir)) {
      rmSync(join(dir, f));
      mkdirSync(join(dir, f));
    }
    events.length = 0;
    const second = batchMateLibrary();
    const out2 = await embedder(second.lib, { vectorCacheDir: dir, onCacheEvent: (e) => events.push(e) })(inputs);
    expect(out2).toEqual(out);
    const failed = events.filter((e) => e.kind === 'write-failed').map((e) => e.batch);
    expect(failed).toEqual([0, 1]);
  });

  it('a changed record in a middle batch misses only that batch, and the order stays', async () => {
    const inputs = ['query', ...corpus(20)];
    await embedder(batchMateLibrary().lib)(inputs);
    const changed = [...inputs];
    changed[10] = 'a replaced record';
    const next = batchMateLibrary();
    const events: string[] = [];
    const out = await embedder(next.lib, { onCacheEvent: (e) => events.push(`${e.kind}:${e.batch}`) })(changed);
    expect(next.counts.batches).toBe(1);
    expect(events).toEqual(['hit:0', 'miss:1', 'hit:2']);
    const fresh = await onnxEmbedder({ loadLibrary: async () => batchMateLibrary().lib, cacheDir: root, expectedDims: WIDTH })(changed);
    expect(out).toEqual(fresh);
  });

  it('a library with no cache directory and no named location is a miss with that reason', async () => {
    const events: { kind: string; detail?: string }[] = [];
    const { lib } = batchMateLibrary();
    await onnxEmbedder({ loadLibrary: async () => lib, expectedDims: WIDTH, vectorCache: true, onCacheEvent: (e) => events.push(e) })(['q']);
    expect(events).toEqual([{ kind: 'miss', batch: 0, detail: 'no cache location' }]);
  });

  it('a timeout still writes the batches that finished, and the budget counts only missed texts', async () => {
    const inputs = ['query', ...corpus(20)];
    const slow = batchMateLibrary();
    const pipeline = slow.lib.pipeline;
    let calls = 0;
    slow.lib.pipeline = async (...args: Parameters<typeof pipeline>) => {
      const extract = (await pipeline(...args)) as (t: string[]) => Promise<unknown>;
      return Object.assign(async (t: string[]) => {
        calls += 1;
        if (calls >= 3) await new Promise((r) => setTimeout(r, 3000));
        return extract(t);
      }, { tokenizer: { padding_side: 'left' } });
    };
    // 21 texts at 25 ms each is 525 ms: batches 1 and 2 finish, batch 3 waits 3 s and does not.
    await expect(embedder(slow.lib, { perTextTimeoutMs: 25 })(inputs)).rejects.toMatchObject({ reason: 'call-did-not-finish' });
    expect(vecFiles()).toHaveLength(2);
    // Now only batch 3 misses: 5 texts at 25 ms is 125 ms, which the fast fake meets.
    const quick = batchMateLibrary();
    const events: string[] = [];
    await embedder(quick.lib, { perTextTimeoutMs: 25, onCacheEvent: (e) => events.push(e.kind) })(inputs);
    expect(events).toEqual(['hit', 'hit', 'miss']);
    expect(quick.counts.batches).toBe(1);
  });

  it('two calls at once leave only whole files', async () => {
    const inputs = ['query', ...corpus(20)];
    const [a, b] = await Promise.all([embedder(batchMateLibrary().lib)(inputs), embedder(batchMateLibrary().lib)(inputs)]);
    expect(b).toEqual(a);
    expect(readdirSync(cacheDir()).every((f) => f.endsWith('.vec'))).toBe(true);
  });
});

/**
 * One vector directory serves every model that runs against it. The file header holds no model
 * name; the file name does: it is the SHA-256 of the model id, the dtype, the model file stamp
 * and the texts. So a model never meets the vectors of another model, and the cases below show
 * that through the embedder, not through the key function.
 */
describe('onnx vector cache: one directory, more than one model', () => {
  const OTHER_MODEL = 'example-org/other-embedding-model';
  const OTHER_WIDTH = WIDTH + 2;
  /** The stamp of both model files: size 5 and this time in seconds. Only the model id then differs. */
  const SAME_TIME = 1_700_000_000;

  /** Puts a model file of 5 bytes and a fixed time where the embedder stamps it. */
  function placeModelFile(modelId: string): void {
    const dir = join(root, ...modelId.split('/'), 'onnx');
    mkdirSync(dir, { recursive: true });
    const file = join(dir, 'model_fp16.onnx');
    writeFileSync(file, 'graph');
    utimesSync(file, SAME_TIME, SAME_TIME);
  }

  const inputs = ['query', ...corpus(20)];
  const batchCount = Math.ceil(inputs.length / ONNX_BATCH_SIZE);

  /** One embedder per model: its own fake weights, its own id, its own width. */
  function modelRun(modelId: string | undefined, salt: string, width = WIDTH, extra: Partial<OnnxEmbedderOptions> = {}) {
    const fake = batchMateLibrary('4.3.2', salt, width);
    const run = embedder(fake.lib, { ...(modelId === undefined ? {} : { modelId }), expectedDims: width, ...extra });
    return { counts: fake.counts, run };
  }

  /** What a model gives with no cache at all. */
  const uncached = (modelId: string | undefined, salt: string, width = WIDTH, texts: readonly string[] = inputs) =>
    onnxEmbedder({
      loadLibrary: async () => batchMateLibrary('4.3.2', salt, width).lib,
      cacheDir: root,
      expectedDims: width,
      ...(modelId === undefined ? {} : { modelId }),
    })(texts);

  it('another model id with the same texts, dtype and model file stamp is a miss, and its vectors are its own', async () => {
    placeModelFile(ONNX_EMBEDDING_MODEL);
    placeModelFile(OTHER_MODEL);
    const first = modelRun(undefined, 'weights-a:');
    const a = await first.run(inputs);
    expect(vecFiles()).toHaveLength(batchCount);

    const events: string[] = [];
    const second = modelRun(OTHER_MODEL, 'weights-b:', WIDTH, { onCacheEvent: (e) => events.push(e.kind) });
    const b = await second.run(inputs);
    expect(events).toEqual(Array.from({ length: batchCount }, () => 'miss'));
    expect(second.counts.loads).toBe(1);
    expect(b).not.toEqual(a);
    expect(b).toEqual(await uncached(OTHER_MODEL, 'weights-b:'));
    // The second model wrote its own files and left the files of the first model alone.
    expect(vecFiles()).toHaveLength(2 * batchCount);
  });

  it('each model then reads its own files: same model accepted, no load', async () => {
    placeModelFile(ONNX_EMBEDDING_MODEL);
    placeModelFile(OTHER_MODEL);
    const a = await modelRun(undefined, 'weights-a:').run(inputs);
    const b = await modelRun(OTHER_MODEL, 'weights-b:').run(inputs);
    for (const [modelId, salt, want] of [
      [undefined, 'weights-a:', a],
      [OTHER_MODEL, 'weights-b:', b],
    ] as const) {
      const again = modelRun(modelId, salt);
      expect(await again.run(inputs)).toEqual(want);
      expect(again.counts.loads).toBe(0);
    }
  });

  it('a file of another width at the key of a model is a miss and is repaired, never read', async () => {
    placeModelFile(ONNX_EMBEDDING_MODEL);
    placeModelFile(OTHER_MODEL);
    // Two full batches, so every file holds the same number of rows and only the width can differ.
    const full = corpus(2 * ONNX_BATCH_SIZE);
    // The first model fills the directory with vectors of WIDTH.
    await modelRun(undefined, 'weights-a:').run(full);
    // The second model, of another width, runs once in a scratch directory. Its file names are its keys.
    const scratch = join(root, 'scratch-b');
    await modelRun(OTHER_MODEL, 'weights-b:', OTHER_WIDTH, { vectorCacheDir: scratch }).run(full);
    const keys = readdirSync(scratch).filter((f) => f.endsWith('.vec'));
    expect(keys).toHaveLength(2);
    // Plant the files of the first model under the keys of the second: the foreign file of a legacy store.
    const own = vecFiles();
    expect(own).toHaveLength(2);
    keys.forEach((key, i) => copyFileSync(join(cacheDir(), own[i]!), join(cacheDir(), key)));
    for (const key of keys) expect(readFileSync(join(cacheDir(), key)).readUInt32LE(8)).toBe(WIDTH);

    const events: string[] = [];
    const second = modelRun(OTHER_MODEL, 'weights-b:', OTHER_WIDTH, { onCacheEvent: (e) => events.push(e.kind) });
    const b = await second.run(full);
    expect(events).toEqual(['miss', 'miss']);
    expect(second.counts.loads).toBe(1);
    expect(b).toEqual(await uncached(OTHER_MODEL, 'weights-b:', OTHER_WIDTH, full));
    expect(b.every((row) => row.length === OTHER_WIDTH)).toBe(true);
    // The planted files are replaced by files of the right width.
    for (const key of keys) expect(readFileSync(join(cacheDir(), key)).readUInt32LE(8)).toBe(OTHER_WIDTH);
  });

  it('a model that replies with another length than the call expects is refused, and nothing is stored', async () => {
    placeModelFile(OTHER_MODEL);
    const wrong = modelRun(OTHER_MODEL, 'weights-b:', OTHER_WIDTH, { expectedDims: WIDTH });
    const error = await wrong.run(inputs).catch((e: unknown) => e);
    expect(error).toMatchObject({ name: 'EmbeddingUnavailable', reason: 'reply-not-a-vector' });
    expect((error as Error).message).toContain('its length is not the length expected for the model');
    expect(vecFiles()).toHaveLength(0);
  });

  it('a store written by the format of release 18.3.0 is read: no stored vector is orphaned', async () => {
    // The file name is the SHA-256 of the format, the default model id, the dtype, the options, the
    // padding side, the stamp [5, 1700000000000] and the one text. A change to any of them orphans every
    // file that a user holds, and this name then misses. The bytes are laid out here, apart from the writer.
    placeModelFile(ONNX_EMBEDDING_MODEL);
    const name = '4a9d4209f7fab68933a88322c3fb04623d7c429531a0ef3e0ba20abd621184ad.vec';
    const stored = [0.25, -0.5, 0.125, 0.75];
    const version = Buffer.from('4.3.2', 'utf8');
    const file = Buffer.alloc(12 + 4 + version.length + stored.length * 8);
    file.write('UPTV', 0, 'latin1');
    file.writeUInt32LE(1, 4);
    file.writeUInt32LE(stored.length, 8);
    file.writeUInt32LE(version.length, 12);
    version.copy(file, 16);
    stored.forEach((x, i) => file.writeDoubleLE(x, 16 + version.length + i * 8));
    mkdirSync(cacheDir(), { recursive: true });
    writeFileSync(join(cacheDir(), name), file);

    const events: string[] = [];
    const run = modelRun(undefined, '', WIDTH, { onCacheEvent: (e) => events.push(e.kind) });
    expect(await run.run(['legacy query'])).toEqual([stored]);
    expect(events).toEqual(['hit']);
    expect(run.counts.loads).toBe(0);
    // The writer names a new file the same way.
    rmSync(join(cacheDir(), name));
    await modelRun(undefined, '').run(['legacy query']);
    expect(vecFiles()).toEqual([name]);
  });
});
