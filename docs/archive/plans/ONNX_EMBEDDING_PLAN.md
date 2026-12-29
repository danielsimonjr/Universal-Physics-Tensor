# In-process ONNX retrieval for `upt retrieve --embed`

## 0. Study record and live retrieval

The criterion 3 study (pre-registration Amendments 11 and 12) used
`qwen3-embedding:4b` through Ollama, with 2,560 dimensions. Preserve the frozen
vectors in `docs/research/criterion3/embeddings/qwen3-embedding-4b.json` (SHA-256
`8fd79d2c…`), `FROZEN_VECTOR_DIMS`, `FROZEN_VECTOR_SHA256` and the frozen-file test.

The owner's instruction for live retrieval (2026-11-15) reads “For UPT, we need to
plan to use an ONNX Runtime enable embedding like transformerjs instead of qwen3
embedding 4b.” Record this distinction from Amendment 12 item (b) in the study
amendments. Changing a retrieval
backend must never re-score a study. A separate scoring condition requires owner
approval and pre-registration of the model, file hash, query format and vector file.

## 1. Goal

`upt retrieve --embed` computes embeddings in process with ONNX Runtime, through
`@huggingface/transformers` (transformers.js). No Ollama process, no GPU and no network service are
necessary after the model files are in the local cache.

The design rules of `docs/design/tier-11-hybrid-retrieval.md` stay:

- An embedding order is a proposal. `rankByStructure` accepts. Cosine similarity does not enter that
  score.
- The default command path does not call out of process and does not import an embedding library.
- A failed `--embed` prints the atlas search and a named reason, and exits 0.

## 2. Model

| Candidate | Width | Files (from the Hub listing) | Verdict |
|---|---|---|---|
| `onnx-community/Qwen3-Embedding-0.6B-ONNX`, dtype `q8` | 1024 | `onnx/model_quantized.onnx` 614 MB | Option. The vectors change with the batch that holds the text (spike record), so the order depends on the corpus size. |
| same repository, dtype `fp16` | 1024 | `onnx/model_fp16.onnx` + data 1.20 GB | **UPT default** (Amendment 15). Same family and query form as the study model. The vectors do not change with the batch. |
| same repository, dtype `fp32` | 1024 | `onnx/model.onnx` + data 2.40 GB | Reference only. |
| `onnx-community/Qwen3-Embedding-4B-ONNX` | 2560 | `model.onnx_data` 16.1 GB, fp32 only | Refused: too large for a CPU library default. |
| third-party INT8 builds of the 4B model (for example `mariusbrt/Qwen3-Embedding-4B-ONNX-int8`) | 2560 | not measured | Not chosen: not from `onnx-community`, and live retrieval does not require 2560 dimensions. |

The width 1024 is `hidden_size` in the repository's `config.json`.

Facts from the model card that the implementation must obey:

- Pooling is `last_token`, and the vectors are L2-normalized (`pooling: "last_token", normalize: true`).
- The query form is `Instruct: <task>` newline `Query:<query>`. The card writes no space after
  `Query:`. The registered UPT form has a space. Keep the UPT form, and record the difference in the
  amendment. A spike measures whether the space changes the rank on the criterion 3 queries.
- Documents have no instruction prefix. This agrees with the registered UPT form.

The model id and the dtype are parameters with one default in one place. `--embed-model=ID` and a
`--embed-dtype=q8|fp16|fp32` replace them.

## 3. Package shape

- `@huggingface/transformers` is an **optional peer dependency**, in the same pattern as
  `@viz-js/viz` (`peerDependenciesMeta.optional`, dynamic `import()` in one module).
- Check the resolved peer dependency graph for native packages such as
  `sharp` and `onnxruntime-node`. An optional peer keeps them
  out of every install that does not ask for embeddings.
- Alternative, lighter but more code: `onnxruntime-node` plus `@huggingface/tokenizers`, with the
  tokenize, session, last-token pool and normalize steps written in UPT. Choose this only if spike 1
  shows that `sharp` fails to install on a supported platform.
- The module `src/atlas/benchmark/onnx-embedder.ts` exports one `Embedder`. The `Embedder` seam of
  `hybrid-retrieval.ts` does not change.

## 4. Fallback reasons

The in-process path uses the following reasons.

| Reason key | Text |
|---|---|
| `library-not-installed` | the embedding library is not installed |
| `model-not-cached` | the model is not in the local cache, and the download is not allowed or failed |
| `session-failed` | the ONNX session did not load |
| `reply-not-a-vector` | the reply is not a vector, or its length is not the expected length |
| `call-did-not-finish` | the call does not finish |

A download must not count as "the call does not finish".
`--embed` therefore never downloads by default. `upt retrieve --fetch-model` downloads to the
transformers.js cache and prints the path and the file hash. The cache location is the
transformers.js cache setting, verified in spike 1, and an environment variable replaces it.

## 5. Backend compatibility

Use ONNX by default and select the local Ollama service with `--embed-backend=ollama`.
Keep `--ollama-url` for explicit endpoint selection. Read fallback settings from
the `embed` role of `models.yaml`. An explicit `--embed-model` identifies a Hugging Face
model for ONNX or a model tag for Ollama. Check widths against the selected model.
Apply `FROZEN_VECTOR_DIMS` only to the frozen artifact. Removing a supported backend
or option requires a compatibility review.

## 6. Archived validation protocol

Each spike is a measurement, recorded in the PR body.

1. **Install and load.** The CLI runs under Node (`bin/upt.mjs`), and `onnxruntime-node` is a
   native addon. Test the optional peer at the Node floor in `package.json` and
   on CI's Node, on Linux and Windows. Install with the repository's pinned Bun.
   Record whether both native dependencies install and a session opens.
   If the addon needs a higher Node than the package floor, the optional path states that floor.
2. **Cost.** Cold load time, warm time per text, and peak resident memory for q8 and fp16, on the
   study corpus and queries. Compare with the Ollama timeout and choose
   the in-process timeout from the measurements.
3. **Agreement.** Recall at depth 10 on the criterion 3 PRIMARY queries, q8 against fp16. This is a
   disclosed measurement, not a study score. The study is closed (Amendment 13:
   not re-run and not re-scored), so the new amendment explicitly authorizes this measurement as
   disclosed and non-scoring. Read the guard of `tools/criterion3-study/run.ts` before the run.
4. **The query space.** `Query: x` against `Query:x`: the count of queries whose top-10 changes.
5. **Determinism.** Two runs on the same input: byte-identical or not, and the minimum cosine
   between them.

## 7. Tests

- The stub embedder tests and the frozen-file test stay unchanged.
- New unit tests for `onnx-embedder.ts` inject a fake pipeline. They assert the pooling options, the
  query form, the width check and each new fallback reason. They do not load a model.
- `--embed` without the library installed gives `library-not-installed` and the atlas order, exit 0.
- One live test runs only when an environment variable names a cached model. CI does not run it.
- `tests/cli/golden/help.txt` is regenerated by running the CLI, not edited by hand.

## 8. Documentation

See `docs/design/tier-11-hybrid-retrieval.md` for ordering and fallback behavior.
The CLI source is `src/cli/commands/retrieve.ts`. Regenerate `docs/CLI.md`
with `bun scripts/cli-reference.ts`.

## 9. Study constraints

Amendment 14 governs the use of the study corpus in measurements 3–5.
Amendment 15 specifies the fp16 default. Preserve the original study vectors
and keep any live-backend evaluation separate from the registered scores.
