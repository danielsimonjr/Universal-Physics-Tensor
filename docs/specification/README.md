# UPT Formal Specification — Index

Parts I–VI describe the framework. The supplements define particular layers,
research proposals and their limits. For executable behavior consult `src/` and
its tests. The status of a physical claim is separate from implementation coverage.

| Part | File | Scope | Interpretation |
|---|---|---|---|
| I | [Part-I.md](Part-I.md) | Theoretical foundation: the rank-6 catalog `Π`, framing commitment, consistency invariants, and the cross-domain bridges in categories A–E | Core |
| II | [Part-II.md](Part-II.md) | The remaining cross-domain bridge write-ups, plus the tensor-integration mapping | Core. The specification writes up the cross-domain bridges in the catalog. A standard bridge has no heading here |
| III | [Part-III.md](Part-III.md) | Algorithms + information-theoretic definitions | Core; spec-only |
| IV | [Part-IV.md](Part-IV.md) | Validation framework: experimental-validation roadmap (near/medium/long-term) + dimensional-validation protocol | Core; experimental targets aspirational |
| V | [Part-V.md](Part-V.md) | Advanced mathematics: category theory, tensor networks, consistency matrix, experimental design (former §§XXI–XXII applications/risk essays → [`docs/essays/`](../essays/README.md)) | Core; largest + most speculative — read its status note first |
| VI | [Part-VI.md](Part-VI.md) | Practical-implementation framing, Status-Promotion Protocol (§XXVII-B), honest framework statistics, conclusion (former §§XXVIII–XXX application/emergency/governance essays → [`docs/essays/`](../essays/README.md)) | Core |
| VII | [Part-VII-Tensor-Algebra.md](Part-VII-Tensor-Algebra.md) | Tensor-algebra layer: `tensor-symbol`, `tensor-product`, Einstein summation, strict-boundary semantics | Frozen supplement; machine-checked via `TENSOR-RULE` markers |
| VIII | [Part-VIII-Metric-Layer.md](Part-VIII-Metric-Layer.md) | Metric layer: `metric-tensor`, `kronecker-delta`, `tensor-partial-derivative`, raise/lower | Frozen supplement; machine-checked via `TENSOR-RULE` markers |
| IX | [Part-IX-Composition.md](Part-IX-Composition.md) | Bridge composition: numerical-cascade semantics, C1–C5 calibration set, open questions, §9 Phase-D candidate identifications (proposed, unadjudicated) | Research track. See `composeEdges` in `src/composition/compose.ts` for operational semantics |
| X | [Part-X-Curvature-and-Field-Equations.md](Part-X-Curvature-and-Field-Equations.md) | Grammar: connection/curvature node family, Einstein-field-equation layer, structural field-equation nodes | Supplement; descriptive (code-first) |
| XI | [Part-XI-Proposed-Equations.md](Part-XI-Proposed-Equations.md) | Identity-consequence surfacer: machine-derived candidate relations (`upt discover --derive`), held OUT of the catalog pending §XXVII-B review | Supplement; **NON-NORMATIVE / unadjudicated** |
| — | [revision history](../archive/specification/CHANGELOG.md) | Revision-history ledger: the 2026-05 "Wave" adversarial-review provenance, grouped by part | History |
| — | [../essays/](../essays/README.md) | Speculative application/risk essays relocated from Parts V–VI (G-4, 2026-06-11) | Companion; exploratory, non-normative |

## Conventions

- **What the specification writes up**: the cross-domain bridges in
  `data/bridge-catalog.json`. A standard bridge is a catalog record and has no
  heading in Parts I–II. The `type` field on the catalog is authoritative.
  The human-readable ledger is
  [`docs/architecture/bridge-type-classification.md`](../architecture/bridge-type-classification.md).
  BE-1–10 are the implicit diagonal laws (Schrödinger,
  Newton, Maxwell, Einstein, Standard Model) and are not individually catalogued.
  Status counts and the catalog size are in `NOTES.md`.
  Reviewed `formalRef`s use `lean4-physjs` and name the theorems in this
  repository's `lean/`.
  Kind `bridge` is the only kind that lights `formally-proved`. The catalog path
  passes that reference, except an unadjudicated row stays `proposed`.
- **Revision provenance** is recorded in [revision history](../archive/specification/CHANGELOG.md) (2026-06-10).
  Keep the dated corrections and proof citations attached to their original
  statements. Use the [local manifest](../../formal/lean/manifest.json) for the
  scope of each reference. Preserve superseded forms when the rationale
  helps distinguish a valid expression from a rejected one.
- **Formulas** are rendered as `i.upmath.me` SVG images with LaTeX `alt`
  text; the `alt` attribute is the editable source of truth.
- **Drift guards**: `tests/bridges/spec-vs-index.test.ts` pins Part-I/II
  catalog prose against the runtime catalog;
  `tests/dimensional/{tensor,part-viii}-spec-vs-impl.test.ts` pin the
  Part-VII/VIII `TENSOR-RULE` markers bidirectionally against the test
  suite.
