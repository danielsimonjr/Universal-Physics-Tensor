# Lean Sprint — simplify / minimize / optimize

## Scope and evaluation

Deduplicate graph construction and analysis helpers without altering observable
behavior. Compare the same tests and benchmarks on both implementations. Use
the dependency graph to find candidates, then check public types, test imports,
built CLI consumers and documented entry points before removing an export.

## Refactoring choices

| ID | Kind | Change |
|----|------|--------|
| **S1** | dedup | The 41-edge graph was hand-rebuilt in ~10 places (every composition test, `bin/upt.mjs`, analysis defaults). Extract one `CATALOG_GRAPH` constant (`src/composition/catalog-graph.ts`), re-export `@public`. |
| **S2** | dedup | `bridge-derivation-audit.test.ts` carried private copies of `deriveBridge` / `freeParameters` / `subsetsBySize` / `makeInputs` that duplicate `bridge-analysis.ts`'s `attemptDerivation` / `dimensionalFreedom`. Import the real engine; map the status names (`decoy-only`→`decoy`, `unclosable`→`open`) and re-express "admits a closure" as `dimensionalFreedom === 0`. |
| **S3** | dedup | The `D(L,M,T,Θ)` dimension factory was copied across dimensional test files → single `tests/fixtures/dimension.ts`. |
| **S4** | dedup | `linkageMap` + `proposeLinkCandidates` rebuilt an identical `QUANTITY_IDENTIFICATIONS` canonicalizer (+ `quantitiesOf`). Extract `quantityCanonicalizer()` / `quantitiesOf()`. **Preserve** `anchoringDistance`'s raw-name behavior — its distance-0/∞ contract is pinned by `bridge-priority.test.ts`. |
| **M1** | trim | Un-export 5 internal-only symbols: `createFormulaDimensionChecker`, `createMathtsFormulaParser`, `FUNDAMENTAL_CONSTANTS`, `DATA_CONFRONTED_BE_IDS`, `NamedConstant`. |
| **M2** | trim | Triage the remaining flagged exports → un-export 5 confirmed internal-only: `numberToCellConfidence`, `checkRegimeConsistency`, BE-20's `INV_LENGTH_2`, `bianchiResidualAt`, `MetricFnNested`. |

## What was deliberately NOT touched

- **`FieldSpec`** (param of exported `validateFiniteInputs`) and
  **`LowerNodeRecur`** (param of exported `lowerCovariantDerivative`): the dep
  tool flags them, but they are parameters of **exported** functions. With
  `declaration: true` (the build emits `.d.ts`), un-exporting them is a
  hard tsc error (TS4023/4078). Retained.
- **`bridge-analysis` result-type interfaces** (`DerivationResult`,
  `BridgePriorityEntry`, `LinkageCluster`, `LinkageMap`, `LinkCandidate`,
  `DerivationStatus`, `Grounding`, `Tier`): return types of the module's
  exported functions — same `.d.ts` constraint.
- **`lowerBianchiResidual`**: dep-tool false negative — it *is* imported by
  `src/numerical/lowering.ts`. Left as-is.
- All `@public` / `PRE_V071`-tracked surface (`*ValidationResult`,
  `GeodesicIntegratorInputs/Result`, `GravitationalLensingInputs/Result`,
  `CurvatureKindSpec`, `BE50_TIME_SYMMETRY_PREDICATE_STRUCTURAL`).

## Evidence

Use the public-surface snapshot to review `CATALOG_GRAPH` explicitly. Compare
unused-export reports only with identical analysis settings. The [original measurement](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/f94153960ef02275bc3ef2058f5eaf893b12b5f3/docs/planning/Lean-Sprint-Plan.md#L49-L56)
records the comparison and checks for the reference tree.
