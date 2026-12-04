/**
 * Optional embedding retrieval. An embedder proposes an order. `rankByStructure`
 * decides what is accepted. Cosine similarity does not enter that score.
 *
 * The Ollama implementation speaks HTTP to a local process. The ONNX embedder
 * lives in `onnx-embedder.ts` and loads its library by dynamic import only when
 * it is called. Nothing calls out of process unless a caller asks for
 * embeddings and supplies that implementation.
 *
 * The query form is the one registered in pre-registration Amendment 11.
 * Corpus records are embedded as their text, with no instruction prefix.
 *
 * @module atlas/benchmark/hybrid-retrieval
 * @internal
 */

import { pairwiseDot } from '@danielsimonjr/mathts-core';
import { compareCodepoint } from '../../core/compare.js';
import { CANONICAL_EQUATIONS } from '../../canonical/registry.js';
import { canonicalResidual, monomialResidual } from '../../canonical/residual.js';
import { rankByStructure, type CorpusRecord, type RetrievalQuery } from './baselines.js';
import { EMBED_ROLE } from '../../core/models-file.js';

/** The instruction line registered with the embedding condition. @internal */
export const EMBEDDING_INSTRUCTION =
  'Given a physics claim, retrieve the established physical relation that the claim restates or misuses';

/**
 * Length stored in the frozen vector file
 * `docs/research/criterion3/embeddings/qwen3-embedding-4b.json`.
 * A live reply of another length is not that file's vector.
 * @internal
 */
export const FROZEN_VECTOR_DIMS = 2560;

/** SHA-256 of that frozen file, as registered in Amendment 11. @internal */
export const FROZEN_VECTOR_SHA256 = '8fd79d2c6aaaf95c67f9a29ceb5fe4b88b42970c8e514d98c72c00a2c519cbdc';

/**
 * How long a local Ollama call may run before it counts as not finishing.
 * The design names that outcome and does not name a duration.
 * @internal
 */
export const OLLAMA_TIMEOUT_MS = 5000;

/** What the caller hears when embeddings were not asked for. @internal */
export const ATLAS_ONLY_NOTE = 'Embeddings were not requested. This is the atlas search.';

/** What the caller hears when an embedding order was computed and then not accepted. @internal */
export const PROPOSAL_NOTE =
  'The embedding order is a proposal, not evidence and not an acceptance. The atlas search accepted a separate order. Cosine similarity does not enter that score.';

const REASON_TEXT = {
  'process-not-there': 'the process is not there',
  'model-not-there': 'the model is not there',
  'server-error': 'the server answered an error status',
  'reply-not-a-vector':
    'the reply is not a vector, or its length is not the length expected for the model',
  'call-did-not-finish': 'the call does not finish',
  'library-not-installed': 'the embedding library is not installed',
  'model-not-cached': 'the model is not in the local cache, and the download is not allowed or failed',
  'session-failed': 'the ONNX session did not load',
} as const;

/** Why an embedding request fell back to the atlas search. @internal */
export type EmbeddingFallbackReason = keyof typeof REASON_TEXT;

/** An embedding request that cannot be used. The atlas search still answers. @internal */
export class EmbeddingUnavailable extends Error {
  readonly reason: EmbeddingFallbackReason;
  constructor(reason: EmbeddingFallbackReason, detail?: string) {
    super(detail === undefined ? REASON_TEXT[reason] : `${REASON_TEXT[reason]} (${detail})`);
    this.name = 'EmbeddingUnavailable';
    this.reason = reason;
  }
}

/** One vector per string, every vector the same length. @internal */
export type Embedder = (texts: readonly string[]) => Promise<readonly (readonly number[])[]>;

/** `Instruct: …` newline `Query: …`, the registered query form. @internal */
export function queryInput(claim: string): string {
  return `Instruct: ${EMBEDDING_INSTRUCTION}\nQuery: ${claim}`;
}

/**
 * A pure function of the text. The same text is the same vector.
 * `v = [sum of char codes, sum of (index+1) times char code]`.
 * @internal
 */
export function stubVector(text: string): readonly number[] {
  let sum = 0;
  let weighted = 0;
  for (let i = 0; i < text.length; i++) {
    const code = text.charCodeAt(i);
    sum += code;
    weighted += (i + 1) * code;
  }
  return [sum, weighted];
}

/** The stub embedder. It does not open a socket. @internal */
export const stubEmbedder: Embedder = async (texts) => texts.map((text) => stubVector(text));

/**
 * Cosine similarity, from MathTS core's `pairwiseDot` (pairwise summation over
 * any `ArrayLike<number>`, the frozen `Float32Array` vectors included; the
 * typed `dot` of the functions package takes a plain array or a `Float64Array`
 * only, and routes the latter to an async path). The norms are the same dot
 * product, so a vector against itself is exactly 1 (`√(x·x) = x`).
 * Unequal lengths are not a similarity.
 * @internal
 */
export function cosine(a: ArrayLike<number>, b: ArrayLike<number>): number {
  if (a.length !== b.length) {
    throw new EmbeddingUnavailable('reply-not-a-vector');
  }
  const na = pairwiseDot(a, a);
  const nb = pairwiseDot(b, b);
  if (na === 0 || nb === 0) return 0;
  return pairwiseDot(a, b) / Math.sqrt(na * nb);
}

/**
 * Best cosine first. A tie breaks by record id, so the order does not depend
 * on which vector was computed last.
 * @internal
 */
export function rankByCosine(
  query: ArrayLike<number>,
  records: readonly { readonly id: string; readonly vector: ArrayLike<number> }[],
): string[] {
  return records
    .map((r) => ({ id: r.id, s: cosine(query, r.vector) }))
    .sort((a, b) => (b.s !== a.s ? b.s - a.s : compareCodepoint(a.id, b.id)))
    .map((x) => x.id);
}

/** Decode a little-endian float32 vector stored as base64, the frozen file's encoding. @internal */
export function decodeFloat32(encoded: string): Float32Array {
  const bytes = Buffer.from(encoded, 'base64');
  if (bytes.byteLength === 0 || bytes.byteLength % 4 !== 0) {
    throw new EmbeddingUnavailable('reply-not-a-vector');
  }
  return new Float32Array(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength));
}

/**
 * The live canonical registry as retrieval records. Text is the name and the latex.
 * The expression is the residual `target − scalarAst` (`canonicalResidual`), so a
 * claim written as a relation can key-match. An entry with no `scalarAst` uses the
 * residual of its L0 monomial (`monomialResidual`). An entry with neither has no
 * `expr` key. @internal
 */
export function canonicalRetrievalCorpus(): CorpusRecord[] {
  return CANONICAL_EQUATIONS.map((equation) => {
    const expr = canonicalResidual(equation) ?? monomialResidual(equation);
    const left = expr?.kind === 'op' ? expr.args[0] : undefined;
    const rhs = expr?.kind === 'op' ? expr.args[1] : undefined;
    return {
      id: equation.id,
      text: `${equation.name}. ${equation.formula_latex}`,
      ...(expr === undefined ? {} : { expr }),
      ...(left?.kind === 'symbol' && rhs !== undefined ? { solved: { target: left, rhs } } : {}),
    };
  });
}

/** Where an Ollama embedder reaches the server, which model it asks for, and the vector width it expects. @internal */
export interface OllamaEmbedderOptions {
  readonly baseUrl: string;
  /**
   * The Ollama model tag. When it is absent or blank, each call of the embedder reads the
   * `embed` role of the models file (`UPT_MODELS_FILE`, else `models.yaml` in the package root).
   * A missing or invalid file, or a file with no `embed` role, is a `ModelsFileError` that names the path.
   */
  readonly model?: string;
  /**
   * The vector length to require. When this is not given, every row of a reply
   * must have the length of the first row, so one length serves every row.
   */
  readonly expectedDims?: number;
  readonly timeoutMs?: number;
  readonly fetchImpl?: (url: string, init?: RequestInit) => Promise<Response>;
}

/**
 * An Ollama embedder. Off unless a caller constructs it. The host is `options.baseUrl`. The model
 * is `options.model`, else the `embed` role of the models file, read at each call of the embedder.
 * @internal
 */
export function ollamaEmbedder(options: OllamaEmbedderOptions): Embedder {
  const named = options.model?.trim();
  // No model is held to a fixed length here. The caller names a length, or
  // every row of a reply must share the length of the first row.
  const expectedDims = options.expectedDims;
  const timeoutMs = options.timeoutMs ?? OLLAMA_TIMEOUT_MS;
  const fetchImpl = options.fetchImpl ?? fetch;
  const base = options.baseUrl.replace(/\/$/, '');
  return async (texts) => {
    const model = named ? named : (await (await import('../../core/models-file.js')).loadRole(EMBED_ROLE)).model;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      let response: Response;
      try {
        response = await fetchImpl(`${base}/api/embed`, {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ model, input: [...texts] }),
          signal: controller.signal,
        });
      } catch {
        if (controller.signal.aborted) throw new EmbeddingUnavailable('call-did-not-finish');
        throw new EmbeddingUnavailable('process-not-there');
      }
      // Ollama answers an unknown model with 404; the status is the signal, not the body's text.
      if (response.status === 404) throw new EmbeddingUnavailable('model-not-there');
      // Any other error status is the server refusing the call: not an absent
      // model, and not a reply whose shape was read and found wanting.
      if (!response.ok) throw new EmbeddingUnavailable('server-error', `status ${response.status}`);
      let body: unknown;
      try {
        body = await response.json();
      } catch {
        throw new EmbeddingUnavailable('reply-not-a-vector');
      }
      const embeddings = (body as { embeddings?: unknown }).embeddings;
      if (!Array.isArray(embeddings) || embeddings.length !== texts.length) {
        throw new EmbeddingUnavailable('reply-not-a-vector');
      }
      const vectors: number[][] = [];
      const first: unknown = embeddings[0];
      const want = expectedDims ?? (Array.isArray(first) ? first.length : 0);
      for (const row of embeddings) {
        if (!Array.isArray(row) || want < 1 || row.length !== want || row.some((x) => typeof x !== 'number' || !Number.isFinite(x))) {
          throw new EmbeddingUnavailable('reply-not-a-vector');
        }
        vectors.push(row);
      }
      return vectors;
    } finally {
      clearTimeout(timer);
    }
  };
}

/** Both orders, kept apart. `accepted` is always `rankByStructure`. @internal */
export interface HybridRetrieval {
  readonly embeddings: 'not-requested' | 'used' | 'fallback';
  readonly fallback: EmbeddingFallbackReason | null;
  readonly proposals: readonly string[] | null;
  readonly accepted: readonly string[];
  readonly note: string;
}

function noteFor(base: string, query: RetrievalQuery): string {
  if (query.expr !== undefined) return base;
  return `${base} The claim has no expression, so nothing is accepted: the atlas search ranks by structure, and a text claim has none to rank.`;
}

/** The atlas acceptance: by structure when the query has an expression; nothing for a text claim. */
function acceptedFor(query: RetrievalQuery, corpus: readonly CorpusRecord[]): readonly string[] {
  return query.expr === undefined ? [] : rankByStructure(query, corpus);
}

function fallbackResult(query: RetrievalQuery, accepted: readonly string[], reason: EmbeddingFallbackReason): HybridRetrieval {
  return {
    embeddings: 'fallback',
    fallback: reason,
    proposals: null,
    accepted,
    note: noteFor(`Embeddings were requested, but they could not be used: ${REASON_TEXT[reason]}. This is the atlas search.`, query),
  };
}

/**
 * Atlas search, optionally after an embedding proposal. A fallback is the
 * atlas answer plus a named reason. It does not throw.
 * @internal
 */
export async function retrieveHybrid(args: {
  readonly query: RetrievalQuery;
  readonly corpus: readonly CorpusRecord[];
  readonly embeddings?: boolean;
  readonly embedder?: Embedder;
}): Promise<HybridRetrieval> {
  const accepted = acceptedFor(args.query, args.corpus);
  if (args.embeddings !== true) {
    return {
      embeddings: 'not-requested',
      fallback: null,
      proposals: null,
      accepted,
      note: noteFor(ATLAS_ONLY_NOTE, args.query),
    };
  }
  if (args.embedder === undefined) {
    return fallbackResult(args.query, accepted, 'process-not-there');
  }
  const inputs = [queryInput(args.query.text), ...args.corpus.map((record) => record.text)];
  let vectors: readonly (readonly number[])[];
  try {
    vectors = await args.embedder(inputs);
  } catch (error) {
    if (error instanceof EmbeddingUnavailable) return fallbackResult(args.query, accepted, error.reason);
    throw error;
  }
  if (vectors.length !== inputs.length) return fallbackResult(args.query, accepted, 'reply-not-a-vector');
  try {
    const proposals = rankByCosine(
      vectors[0]!,
      args.corpus.map((record, index) => ({ id: record.id, vector: vectors[index + 1]! })),
    );
    return {
      embeddings: 'used',
      fallback: null,
      proposals,
      accepted,
      note: noteFor(PROPOSAL_NOTE, args.query),
    };
  } catch (error) {
    if (error instanceof EmbeddingUnavailable) return fallbackResult(args.query, accepted, error.reason);
    throw error;
  }
}
