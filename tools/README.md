# Developer tools

Run commands from the repository root. Install the locked dependencies with
`bun install --frozen-lockfile`. Run `bun run build` before you use tools that import
the compiled library from `dist/`. Keep generated dependencies out of Git.

## Repository checks

| Tool | How to use it |
|---|---|
| [create-dependency-graph](create-dependency-graph/) | Run `bun run docs:deps` to regenerate the [architecture reports](../docs/architecture/). The generator uses the root lockfile for `js-yaml`. |
| [plan-doc-audit](plan-doc-audit/) | Run `bun run audit:plans` to check symbols in [active tasks](../ACTIVE.md) against the source. Archived plans stay outside the default audit. |
| [layer-order](layer-order/) | Run `bun run layer:check` to find cycles and upward imports. The check compares the allowlist with `origin/master`. |
| [code-docs-ratchet](code-docs-ratchet/) | Run `bun tools/code-docs-ratchet/check.ts --base origin/master` to check changed exports for missing summaries. |
| [gate-inputs](gate-inputs/) | The [pre-push hook](../.githooks/pre-push) verifies the commit and working tree before the test run. |
| [duplicate-owner-scans.ts](duplicate-owner-scans.ts) | The [ownership tests](../tests/architecture/single-owner.test.ts) use these helpers to find duplicate definitions of registry data. |

## Research and verification

| Tool | Purpose and inputs |
|---|---|
| [formalref-axiom-gate](formalref-axiom-gate/) | Check the [Lean manifest](../formal/lean/manifest.json). For Physlib probes, run `bun run atlas:formal-gate --physlib <checkout>`. |
| [citation-quote-check](citation-quote-check/) | Run `bun run atlas:quote-check --sources <dir>` to compare quotations and locators with downloaded sources. Install `pdftotext`, `pdftoppm` and Tesseract for PDF extraction and OCR. |
| [criterion3-export](criterion3-export/) | Run `bun run atlas:c3-export` to prepare the frozen corpus, opaque item identifiers and leakage report. |
| [criterion3-study](criterion3-study/) | Import labels with `bun run atlas:c3-labels --labels <dir>`. Run the in-process retrieval conditions with `bun run atlas:c3-run`. The separate `embedding.ts` script creates or scores frozen vectors. |
| [equation-recovery](equation-recovery/) | Build first. Run `node tools/equation-recovery/control.mjs` for regression controls. Use `node tools/equation-recovery/run.mjs PACKET.json KEY.json [GRAPH.json]` for a study. |
| [dataset-replay.mjs](dataset-replay.mjs) | Build first. Run `node tools/dataset-replay.mjs` to reproduce the [source comparisons](../docs/research/phase3-dataset-verification.md). |
| [wkb-rectangle.mjs](wkb-rectangle.mjs) | Run `node tools/wkb-rectangle.mjs profile.json` to calculate an equivalent rectangle. Supply `stateEnergyJ` and ordered `points` with `positionM` and `potentialJ`. |
| [bohr-width-review.mjs](bohr-width-review.mjs) | Build first. Run `node tools/bohr-width-review.mjs input.json` to compare widths for the [barrier study](../docs/research/bohr-width-validation/). Supply a `cases` array with the nominal values and optional joint samples. |

## File utilities

- [chunking-for-files](chunking-for-files/) splits large files and merges the parts from a manifest.
- [compress-for-context](compress-for-context/) reduces text and structured files to fit a context window.
