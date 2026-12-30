# Universal Physics Tensor — System Architecture

---

## Table of Contents

1. [System Overview](#system-overview)
2. [Architecture Principles](#architecture-principles)
3. [Module Organization](#module-organization)
4. [Key Types and Entry Points](#key-types-and-entry-points)
5. [TensorEngine Architecture](#tensorengine-architecture)
6. [Bridge Catalog Architecture](#bridge-catalog-architecture)
7. [Validation Pipeline](#validation-pipeline)
8. [Automatic Differentiation Architecture](#automatic-differentiation-architecture)
9. [Key Design Decisions](#key-design-decisions)
10. [Testing Strategy](#testing-strategy)

---

## System Overview

UPT is a TypeScript library for computational physics organized around two concerns:

- **symbolic dimensional analysis** (checking that physics equations are dimensionally consistent);
- **numerical tensor evaluation** (actually computing their values).

These concerns share a common AST — the `ExprNode` union — which serves as the lingua franca between bridge-equation authors, the validator, and the numerical backend. `ExprNode` is the single **semantic IR**. The MathTS expression parser parses physics text. A small adapter turns its parse tree into a normalized parse node, and `parsePhysics` (in `numerical/formula-registry.ts`) transpiles that node **once** to `ExprNode`. Validation, numerical evaluation (`expr-eval`), autodiff, and composition then all operate on `ExprNode`. The parse trees are transient.

A **general-relativity layer** sits on top of these two concerns:

- the connection layer (Christoffel builder, covariant derivative);
- the curvature layer (Riemann/Ricci/Einstein/Bianchi composite nodes, the GL4 symplectic integrator, the perihelion finder);
- the Killing/Einstein-equation/curvature-invariant layer (Killing-vector machinery, the `EinsteinFieldEquationNode` predicate + numerical residual evaluator, Weyl and Kretschmann).

All of these reuse the same `ExprNode` AST and `TensorEngine` backend — they add node kinds and evaluator modules, not parallel infrastructure.

A **composition layer** sits beside the catalog. `src/composition/` is a graph-lite `Quantity`/`BridgeEdge`/`composeEdges` layer. `CATALOG_GRAPH` in `src/composition/catalog-graph.ts` is the relation projection of `data/bridge-catalog.json`. Catalog membership is computable: `src/bridges/membership.ts` is the criterion, `src/bridges/rejected.ts` is the negative catalog (NOT-A-BRIDGE entries), and a confrontation is a catalog record projected by `src/bridges/confrontations.ts`. The catalog file is the source of truth. A GitHub Actions CI workflow (`.github/workflows/ci.yml`) runs the suite.

Three subsystems build on this foundation. First, the **evidence spine**: the **`upt confront`** subsystem reads confrontation records from the catalog through `src/bridges/confrontations.ts`, with a typed `ConfrontationOutcome` discriminated on `value`/`upper-bound`/`consistency`/`table`. The count is in `tests/fixtures/catalog-census.json`. The GW-speed confrontation carries a one-sided caveat.

Second, **discovery-hardening**:

- an adjudication ledger recording prior human review of candidates;
- an axis-compatibility falsifier (`'axis-clash'` verdict);
- consequence-propagation annotation (`src/composition/consequence.ts`) that labels a promising candidate `entailed`/`novel-consequence`/`inconclusive` against the canonical registry.

Third, the **canonical L-layer**: the registry of textbook equations. It includes a condensed-matter domain and the non-monomial "L1-sum" tier. The L1-sum tier holds the canonical laws whose right-hand side is a sum or a transcendental. It lives in `src/canonical/entries/nonmonomial.ts`.

UPT is a falsification instrument rather than a claim of achieved unification. The instrument gives a trustworthy *no* on a candidate identification, and an extraordinary *yes* when one survives. The flagship artifact is the **epistemic-grounding ledger** (`src/composition/grounding.ts`, `describeGrounding`). Every `promising` `upt discover` candidate carries a record of which falsifiers actually passed versus which gates abstained. The candidate also carries the honest ceiling the framework has not crossed (no mechanism test beyond axis-compatibility, no data confrontation for most candidates).

### Key Statistics

This document states no count that changes. The sources of the counts follow.

| Metric | Source |
|--------|--------|
| Source files, exports and re-exports of `src/` | `DEPENDENCY_GRAPH.md`, Summary Statistics (the output of `bun run docs:deps`) |
| Files of each module | `DEPENDENCY_GRAPH.md`, Overview |
| Bridge catalog entries, evaluators and composition-graph edges | `tests/fixtures/catalog-census.json`. The record is `data/bridge-catalog.json`. `BRIDGE_EVALUATORS` (`src/bridges/evaluators.ts`) and `CATALOG_GRAPH` are projected from it |
| Canonical equations | the registry in `src/canonical/registry.ts`. The audit totals are in `tests/fixtures/catalog-census.json` |
| Data-confronted bridges | the `confrontations` array of `data/bridge-catalog.json` |
| TensorEngine implementations | one (`MathTSEngine`) |

Use the module table below to find the owner of an operation. The generated [dependency graph](DEPENDENCY_GRAPH.md) lists files and imports by module.

### Module Distribution

| Module | Responsibility |
|--------|----------------|
| `bridges/` | The catalog engine. `catalog-load.ts` reads `data/bridge-catalog.json`. `expr-parse.ts` builds each expression tree, `rhs-registry.ts` holds it, and `relation-eval.ts` evaluates it. `evaluators.ts` projects the closed-form evaluators. `membership.ts` and `rejected.ts` are the membership criterion and the negative catalog. `confrontations.ts` projects the evidence spine (`listConfrontations()`). `evaluateRelation` lives in `src/composition/evaluate-relation.ts` |
| `cli/` | The typed CLI — `runCli` (returns an exit code, never calls `process.exit`), the `FlagSpec` args parser, the `--json` envelope + non-finite-safe sanitizer (`output.ts`), and the per-command registry (`command.ts`, `commands/`). Every command reaches internals only via the injected `CommandCtx.api`, itself sourced from the `src/cli-api.ts` barrel (a separate 1-file module the dependency-graph tool classifies as `root`). `bin/upt.mjs` resolves `dist/cli/main.js` and maps the returned exit code onto `process.exitCode` |
| `canonical/` | Canonical-equation registry — the textbook **L-layer** ground truth bridges are validated against: the `CanonicalEquation` type (L0/L1/L2 fidelity), the assembled registry + accessors + coverage helpers, the Buckingham-derived L0 fields, the per-equation entry modules, the structural normal-form hash + bridge↔canonical linkage (the F4 circularity guard; stub-identity-tagged so `ln2` ≠ `ln⟨e^−βW⟩`), and the tensor seeder. The registry spreads ten per-domain entry modules from `entries/`: dimensional classics, relativity, mechanics, electromagnetism, fluids and waves, thermodynamics with nuclear and cosmology, atomic, condensed matter, statistical mechanics, and the non-monomial L1-sum tier. `fixed-points.ts` owns the sample points and the constant-ratio statistic. `residual.ts` puts an entry in residual form |
| `atlas/` | Typed relations between physical models: relation types, regimes, error bounds with a machine horizon, the composition table, derived evidence, the witness runners and registry, the model families, versioned export, and the invalid-bridge benchmark. The public set is the root `atlas` namespace (`public.ts`); every other symbol is `@internal` on the `universal-physics-tensor/atlas` subpath. See `COMPONENTS.md`, Atlas Module |
| `composition/` | Graph-lite `Quantity`/`BridgeEdge`/`composeEdges` layer + centralized quantity nodes, alias dispositions, Phase-D enumerator, uncertainty propagation, the identifiability classifier, the retrodiction harness, the unified `explainQuantity` entry point, the (internal) bridge-analysis triage + linkage-map + link-candidate layer, the graph assembled as `CATALOG_GRAPH`, one edge for each catalog relation, the canonical-only graph `CANONICAL_GRAPH` that runs the discovery funnel on standard physics alone, the internal `UniversalTensor`-backed bridge-prediction + the candidate-vetting discovery loop (with anchor-derived + sourced representative-value magnitude gating), the **identity-consequence surfacer** `proposed-bridges.ts` (`deriveProposedBridges`/`proposedBridges()` — `upt discover --derive`), the **physics-map visualization** `graph-viz.ts` (+ `graph-viz-svg.ts` for SVG via the optional `@viz-js/viz` peer — `upt map --format=mermaid|dot|svg`), **user-equation injection + dimensional analysis** `user-equation.ts` (`analyzeUserEquation` — `upt map --equation`), the **canonical comparison** `canonical-compare.ts` (`compareWithCanonical` — a user formula against the canonical equation with the same target and variables, at fixed points: agrees, differs by a factor, differs in form, or prefactor not checked; `upt map --equation`, `upt derive --formula`), the **sourced prefactor table** `canonical-prefactors.ts` (reads the `prefactor` and `groupPrefactor` fields of the canonical entries; each is an exact prefactor with a verbatim quote and a revision-pinned locator, for an entry whose form `src/canonical` records only up to a constant), the **dimension-adjacency review surface** `dimension-adjacency.ts` (`dimensionAdjacency` — same-dimension, name-divergent candidates), and SYMBOLIC composition — `composeSymbolic` over optional `symbolic` ExprNode forms, the Observable contract, the scalar `evalExpr` + `substitute` primitives, and MathTS-backed `simplifyExpr`/`simplifyObservable` |
| `dimensional/` | SI dimensional types, algebra, AST, validator, metric + connection + curvature layer + the Buckingham-π enumerator + the (internal) dimension-spec parser + single-unknown `dimension-inference` |
| `numerical/` | TensorEngine interface, the MathTS engine, lowering, geodesic + GL4 integrators, perihelion finder, Killing/Einstein/Kretschmann evaluators, Klein-Gordon dispersion evaluator, the (internal) scalar-formula parser — MathTS-backed, behind `getFormulaParser` — plus the formula dimensional checker, the geometrized-units boundary adapters (`toGeometrized`/`fromGeometrized`/`geometrizedFactor`, dimension-functor-driven `G^M·c^(T−2M)`) — public — and the `input-validation.ts` leaf (the input validator, which keeps `numerical/` free of an upward dependency on `bridges/`; `grid-field.ts` is a thin re-export, and `GridField` lives in `numerical/types.ts`) |
| `core/` | `UniversalTensor` class, `PhysicalConstants` lookup, flat `*_SI` constants, the `LabeledTensor`/`Cell`/regime-registry layer (flux Rule 3 is ERROR-tier; `LabeledTensor` has an explicit `axisOrder` invariant + `axisOf` and the `mergeAxes`/`splitAxis` rank-changing reshape) |
| `diff/` | Bridge-gradient layer — `bridgeGradientNumerical` (central finite differences over a `BridgeDiffSpec`), `bridgeGradientAST` (the exact derivative of the right-hand side AST of a bridge, through MathTS `compileScalarGradient`) and the bridge specs |
| `cases/` | Qualified applied cases that connect catalog reductions to end-to-end CLI scenarios |
| `entry/` | `src/index.ts` — public re-export surface |
| `relations/` | Shared relation vocabulary: types, composition table, regime algebra, convention check, and category morphisms. `src/atlas/` re-exports the names that moved. |
| `visualization/` | Scientific and engineering notation for displaying a calculated quantity through the `./visualization/notation` export |
| `root` | `src/cli-api.ts` — the CLI API barrel that command modules consume through `CommandCtx` |

---

## Architecture Principles

### 1. AST-First

Every bridge equation that has a symbolic form is an `ExprNode` tree. For a record without an expression, read its metadata and supporting references directly. The tree is the artifact — numerical evaluation and dimensional validation are operations applied to it, not the other way around. The AST-first design means that a bridge can be validated symbolically without ever touching floating-point arithmetic. The design also means that new validators (e.g., a future index-structure checker) can be added without modifying any bridge module.

### 2. Honest Framing

Capabilities that are not implemented are not claimed. The bridge catalog marks equations whose status is unclear. Engine AD operates on user-supplied function closures, not on `ExprNode` trees directly; the exact derivative of a bridge's RHS AST is the separate `bridgeGradientAST` path. In the lowering, the `derivativeStrategy: 'computed'` default on `MetricTensorNode` treats a raw-tensor metric as constant (∂g = 0).

### 3. Interface + Conformance Suite

The `TensorEngine` interface decouples the evaluation surface from any particular linear-algebra library. The one engine, `MathTSEngine`, runs a parameterized conformance suite (`tests/numerical/engine-conformance.ts` and `ad-conformance.ts` define it, and `engine-conformance.mathts.test.ts` and `ad-conformance.test.ts` run it against `MathTSEngine`). Adding a new engine means implementing the interface and passing the suite — no changes to the evaluator.

### 4. Dependency-Shape Signal

The `@danielsimonjr/mathts-*` packages are required `dependencies` in `package.json`, and `src/numerical/engine-registry.ts` has no absent-peer branch: `MathTSEngine` is the active engine. The engine exercises the boundary between UPT and the MathTS packages.

---

## Module Organization

### `bridges/`

The bridges module has two distinct layers that should not be confused:

**Index layer** (`src/bridges/index.ts`): `BRIDGE_EQUATIONS` is the projection of `data/bridge-catalog.json`. Each `BridgeEquationEntry` carries spec-level metadata (id, name, status, known issues, references, dependencies, dimensional signature). This file has no evaluator logic. The JSON file is the source of truth. Type exports (`BridgeEquationEntry`, `BridgeEquationStatus`, `BridgeIssueSeverity`, etc.) describe the catalog shape. The count is in `tests/fixtures/catalog-census.json`.

**Evaluator layer**: `src/bridges/evaluators.ts` projects `BRIDGE_EVALUATORS` from the catalog. `src/bridges/relation-eval.ts` evaluates the expression. `src/bridges/rhs-registry.ts` builds `BRIDGE_RHS_BY_ID` from the same expression. `evaluateRelation` (`src/composition/evaluate-relation.ts`) is the public call. `src/numerical/covariant-eikonal.ts` integrates a covariant eikonal for a null ray. The function is a public numerical evaluator. The closed-form relation of catalog entry be-37 does not call it. `bridge-coverage-audit.md` records the per-bridge coverage audit.

**Membership layer**: `src/bridges/membership.ts` makes catalog membership computable — *a bridge is an edge whose endpoint quantities differ in at least one regime attribute* (`adjudicateBridgeEntry` / `adjudicateCatalog`). `src/bridges/rejected.ts` records negative decisions and their reasons. Consult [the adjudication report](../archive/architecture/v0.8.0-catalog-adjudication.md) for the reasoning behind individual decisions.

**Confrontation layer**: `src/bridges/confrontations.ts` projects each catalog confrontation, including the GW-speed bound and the Planckian-dissipation comparison. The outcome is the recorded comparison. Residual arithmetic stays in `src/bridges/observations/types.ts`.

### `composition/`

The graph-lite composition layer:

- `quantity.ts` (`Quantity` + `RegimeAttributes` + `regimesDiffer`).
- `edge.ts` (`BridgeEdge` with confidence and validity domain; also `CompositionAliasError`).
- `compose.ts` (`composeEdges` — the composition operator). The operator is **not** named `compose`: that name belongs to the `UniversalTensor` factory in `core/tensor.ts`. The operator enforces the name-collision rule via `SOURCE_ALIAS_DISPOSITIONS` / `AliasDisposition`.
- `consistency.ts` (`consistencyRatio`).
- `quantities.ts` (graph nodes projected from `data/quantities.json`; one object per registry row whose `graphNode` is true).
- `enumerate.ts` (`enumerateCompositions`, the Phase-D candidate enumerator; its report partitions alias-colliding pairs into `requiresDisposition`).
- `uncertainty.ts` (`propagateUncertainty`, first-order central-difference-Jacobian propagation).
- `identifiability.ts` (`classifyIdentifiability` / `classifyAll` / `forwardClosure`): the structural over/exactly/under-determined classifier over the directed edge hypergraph. The classifier counts independent derivations of a target from a known set. The count uses a target-removed closure that excludes circular self-support.
- `retrodiction.ts` (`retrodict` / `retrodictNode`): the framework's own falsification benchmark. The benchmark masks an over-determined node and recomputes the node via each independent derivation from ground-truth inputs. The benchmark then checks that the predictions agree. The benchmark is the over-determined verdict made numerical.
- `explain.ts` (`explainQuantity`): the unified entry point. The entry point synthesizes the identifiability classifier, the retrodiction harness, and the dimensional Buckingham-π layer into one `QuantityExplanation` with a plain-language summary. The summary states how the graph computes a target, whether the redundant derivations agree, the recovered value, and whether the known set is dimensionally sufficient.
- `bridge-analysis.ts` (INTERNAL — not on the public surface): `dimensionalFreedom` / `attemptDerivation` / `bridgePriority` (which uses a private `anchoringDistance`). These functions form the structural-triage layer that ranks speculative bridges by *decidability* against the established core. The layer is a review-priority tool, explicitly NOT a credibility score. `npm run bridge-priority` surfaces the layer.
- `compose-surface.ts` (barrel for the namespacing-gate symbols).
- `catalog-graph.ts` projects every catalog relation into the single public `CATALOG_GRAPH` constant. The constant is the graph the CLI and tests consume. `canonical-graph.ts` is the bridge-free counterpart. The module projects the canonical-equation registry into the same `BridgeEdge` vocabulary as `CANONICAL_GRAPH` (constants baked into the evaluators, dimension-guarded). As a result, the discovery/analysis funnel can run on standard physics alone (`upt discover --source=canonical`). The edge count is in `tests/fixtures/catalog-census.json`.

The discovery-hardening pieces are:

- `adjudication.ts` (the human-review ledger, `ADJUDICATIONS`/`annotateAdjudications`);
- `consequence.ts` (post-pass candidate classification against the canonical registry, `annotateConsequences`);
- the axis-compatibility falsifier folded into `compose.ts`'s `effectiveAttributes`.

`grounding.ts` (`describeGrounding`, the epistemic-grounding ledger on `upt discover` verdicts) — see System Overview above for what these do.

**`probe/` (Product B, experimental):** expression/residual search under `src/composition/probe/`. Types, enumerator, budgets, fingerprints, MHC/holdout fit, corpus comparison (`normalForm`), falsification batteries, optional NDJSON workers, and `upt probe`. Not re-exported from `src/index.ts`. Does not mutate `rankDiscoveries` / `VettedCandidate`. Structure probes never flip `axes.ts` `gated`.

### `dimensional/`

The dimensional module is the heart of UPT's symbolic layer. Its responsibilities span four areas:

**SI type system** (`types.ts`): The `Dimension` interface — seven base SI dimensions (`L`, `M`, `T`, `I`, `Theta`, `N`, `J`) represented as a record of `number` exponents. The module exports a named dimension constant (`LENGTH`, `MASS`, `ENERGY`, ...) when a module in `src/` or a test reads it. The generated report `unused-analysis.md` shows any constant that nothing reads.

**Dimension algebra** (`algebra.ts`): Pure functions (`multiply`, `divide`, `power`, `add`, `subtract`, `equals`, `format`) that operate on `Dimension` values. `add` and `subtract` throw `DimensionMismatchError` if operands disagree — this is the mechanism that catches non-homogeneous equations.

**Scalar-formula parser** (`numerical/formula-mathts.ts`, `formula-contract.ts`, `formula-registry.ts`): lets the `upt` CLI evaluate user-supplied closed-form scalar equations. `getFormulaParser`, `formula-mathts.ts` and `formula-contract.ts` are internal. `getFormulaParser` returns the MathTS parser, which is the only parser. `parsePhysics` (`formula-registry.ts`) is the one public string-to-`ExprNode` entry point. `formula-contract.ts` is the shared function table, including `ln`. A bare `e` is the elementary charge. Euler's number is `exp(x)`, for example `exp(1)`. The name `euler` is refused.

**Buckingham-π enumerator** (`buckingham.ts`): `buckinghamPi` enumerates the dimensionless groups of a variable set (exact rational arithmetic — the null space of the dimension matrix; n − r groups). `dimensionallyDetermines` answers whether a governing set fixes a target UP TO A DIMENSIONLESS CONSTANT, returning the (possibly rational) monomial. The principled primitive for the identifiability classifier's exactly-determined case. The result types carry FORM only — no value or constant field — enforcing the honest boundary between dimensional analysis and numerology. Pins the canonical results (pendulum T = const·√(L/g); r_s = const·GM/c²). `dimension-spec.ts` (INTERNAL) parses human dimension strings (named dims, constants, or explicit `L^3.M^-1.T^-2`) into `Dimension`s, so CLI users can declare a custom equation's dimensions without TypeScript.

**AST and validator** (`ast-types.ts`, `validator.ts`):

- The `ExprNode` union type (the AST, declared in the leaf module `ast-types.ts` and re-exported by `validator.ts`).
- The `ValidationResult` interface.
- The `validate()` / `validateEquation()` entry points.

The validator is a recursive tree-walker that calls the algebra functions to infer the dimension at each node. Tensor-aware node kinds (`tensor-symbol`, `tensor-product`, `metric-tensor`, `kronecker-delta`, `tensor-partial-derivative`, `covariant-derivative`) delegate to specialized sub-validators. The curvature/equation node kinds (`riemann-tensor`, `ricci-tensor`, `einstein-tensor`, `bianchi-residual`, `killing-vector`, `conserved-charge`, `stress-energy`, `cosmological-constant`, `einstein-equation`, `weyl-tensor`, `kretschmann-scalar`) also delegate to specialized sub-validators. The tensor-aware kinds use `tensor.ts`, `metric-validators.ts` and `connection-validators.ts`. The eleven curvature/equation kinds dispatch through `validator-registry.ts` to `connection-validators.ts` (for `riemann-tensor`), `curvature.ts`, `weyl-validators.ts`, `curvature-invariants.ts`, `einstein-equation.ts`, `killing-validators.ts` and `stress-energy-validators.ts` (which also validates `cosmological-constant`). The validator tracks free (uncontracted) indices in a mutable `Map` that threads through the recursion.

**Metric and connection layer** (`metric.ts`, `metric-validators.ts`, `connection.ts`, `connection-validators.ts`): Types and validators for the tensor-specific AST kinds. The kinds include metric tensor, Kronecker delta, tensor partial derivative, covariant derivative, `RiemannTensorNode`. The `christoffel()` function in `connection.ts` builds the Γ^λ_μν formula as a composite `ExprNode` tree from the user-supplied metric nodes.

**Curvature layer** (`curvature.ts`, `curvature-composite.ts`, `curvature-invariants.ts`, `weyl-validators.ts`, `einstein-equation.ts`): The GR curvature AST. `curvature.ts` houses the Ricci/Einstein/Bianchi validators and the `ricci`/`einstein` helpers. `bianchiResidual` lives in `src/numerical/bianchi-residual.ts`. `curvature-composite.ts` is the shipped `CurvatureCompositeNode<K,S>` factory + `CURVATURE_KIND_REGISTRY` that all six curvature node kinds (Riemann, Ricci, Einstein, Bianchi, Weyl, Kretschmann) are built from. `curvature-invariants.ts` holds the Kretschmann validator, `weyl-validators.ts` the Weyl validator, and `einstein-equation.ts` `validateEinsteinFieldEquation`. The node types themselves (`KretschmannScalarNode`, `WeylTensorNode`, `EinsteinFieldEquationNode`) are declared in `ast-types.ts`.

### `numerical/`

The numerical module implements the evaluation backend.

**TensorEngine interface** (`tensor-engine.ts`): The compute contract. Defines `EngineTensor` (an opaque rank-N tensor handle), `EinsumSpec` (the engine-agnostic contraction plan), and `TensorEngine` (the interface an engine satisfies). Also defines `ForwardGradResult` / `ReverseGradResult` and `hasAutogradSupport()`.

**MathTSEngine adapter** (`mathts-engine.ts`, available via the `universal-physics-tensor/numerical/mathts-engine` subpath export, not from the main index): The adapter wrapping `@danielsimonjr/mathts-tensor`. `getActiveEngine()` returns this engine (`engine-registry.ts`).

**Lowering** (`lowering.ts`): Translates an `ExprNode` tree into a sequence of `TensorEngine` calls. The lowering is the bridge between the symbolic layer and the numeric layer. The deferred-evaluator node kinds are dispatched through `DEFERRED_EVALUATOR_REGISTRY` — a registry-consulting default arm with compile-time exhaustiveness.

**Geodesic integrators** (`geodesic-integrator.ts`, `gl4-integrator.ts`): `geodesic-integrator.ts` is the fixed-step RK4 integrator. The RK4 integrator takes a Christoffel-symbol closure `(x, out?) => Float64Array(64)` (flat, index 16·λ + 4·μ + ν). The RK4 integrator integrates the (x, v) phase-space system forward in proper time. `gl4-integrator.ts` is the GL4 (Gauss–Legendre 4th-order) symplectic integrator on the canonical (x, p) state, with the inverse metric and its derivatives as inputs. The GL4 integrator is the alternative for long-time integration where energy drift matters. Neither uses a `TensorEngine`. Both work on plain JS arrays. Both call MathTS routines for the stepping: `geodesic-integrator.ts` calls `rk4Trajectory`, which calls `solveODESystem`, and `gl4-integrator.ts` calls `gaussLegendre4`.

**Perihelion finder** (`perihelion-finder.ts`): locates the perihelion in GL4 `(tau, x, p)` snapshots. It estimates the root of dr/dτ by linear interpolation on the bracket. If the cubic Hermite polynomial misses `tauTolerance` at that estimate, the finder calls MathTS `findRoot` (Brent method) on the polynomial. The finder is a public utility. Catalog entry be-52 uses the closed form and does not call it.

**Curvature / GR evaluators**:

- `killing.ts` provides `verifyKillingEquation`, `checkKillingEquation` (the tolerance verdict on the relative residual) and `evaluateConservedCharge`.
- `einstein-equation.ts` provides `evaluateEinsteinEquationResidual` (the scale-normalized Einstein field-equation residual).
- `kretschmann.ts` provides `computeKretschmann` (the Kretschmann-scalar contraction). The function accepts `number[][] | Float64Array` metric inputs. The function uses an exact factored index-raising algorithm instead of the naive O(4⁸) contraction; `benchmarks.md` records the speed-up.
- `christoffel-flat.ts` provides `christoffelFnFlat` (the flat-layout Christoffel accessor).

`curvature-lowering-helpers.ts` handles the lowering of curvature AST node kinds. The module is the home of the `MetricFnFlat` alias — metric closures returning row-major `Float64Array(16)`, the layout the Schwarzschild fixture and Painlevé–Gullstrand metrics use.

**Klein-Gordon dispersion evaluator** (`klein-gordon.ts`): `evaluateKGDispersionResidual` + `verifyKleinGordonPlaneWave` — the plane-wave-sector numerical companion to the dimensional layer's `KleinGordonEquationNode`.

**Engine registry** (`engine-registry.ts`): `getActiveEngine()` / `setActiveEngine()` — global active-engine management for the `evaluateNumerical()` default-engine path.

### `core/`

The core module contains:

- the `UniversalTensor` class (the high-level tensor facade);
- the `PhysicalConstants` lookup (SI values of G, c, ℏ, k_B, etc.);
- `constants.ts` — the flat SI constants (`C_SI`, `G_SI`, `HBAR_SI`, …), the single source of truth for physical constants across the numerical, dimensional, and bridge layers. Most are CODATA 2022 or SI-defined values.

`UniversalTensor` and `PhysicalConstants` are on the public surface. The intelligent-index / regime layer lives here (`labeled-tensor.ts`, `axes-registry.ts`, `universal-index.ts`, `cell.ts`, `flux-rules.ts`, `regime-registry.ts` and the regime builtins) — see `docs/architecture/intelligent-index-tutorial.md`. The `compose()` factory lives with `UniversalTensor` in `tensor.ts`, which keeps `cell.ts` and `tensor.ts` free of a runtime cycle. Runtime and type-only circular dependencies are both **0**: the recursive `ExprNode` union lives in the leaf module `dimensional/ast-types.ts`.

---

## Key Types and Entry Points

### `ExprNode` (`src/dimensional/ast-types.ts`)

The AST union. Every physics expression in UPT is an `ExprNode`:

```typescript
type ExprNode =
  | { kind: 'symbol'; name: string; dim: Dimension }
  | { kind: 'op'; op: '+' | '-' | '*' | '/' | '^'; args: ExprNode[] }
  | { kind: 'integral'; over: ExprNode; integrand: ExprNode; lower?: ExprNode; upper?: ExprNode }
  | { kind: 'derivative'; of: ExprNode; wrt: ExprNode }
  | { kind: 'dirac-delta'; arg: ExprNode }
  | { kind: 'variational-derivative'; functional: ExprNode; field: ExprNode; over: ExprNode }
  | { kind: 'transcendental'; fn: TranscendentalFn; arg: ExprNode }
  | { kind: 'abs'; arg: ExprNode }
  | TensorSymbolNode
  | TensorProductNode
  | MetricTensorNode
  | KroneckerDeltaNode
  | TensorPartialDerivativeNode
  | CovariantDerivativeNode
  | RiemannTensorNode
  | RicciTensorNode
  | EinsteinTensorNode
  | BianchiResidualNode
  | KillingVectorNode
  | ConservedChargeNode
  | StressEnergyTensorNode
  | CosmologicalConstantNode
  | EinsteinFieldEquationNode
  | WeylTensorNode
  | KretschmannScalarNode;
```

The `symbol`, `tensor-symbol`, `metric-tensor` and `kronecker-delta` kinds carry an SI `Dimension` inline. The other kinds build structure from sub-expressions.

### `Dimension` (`src/dimensional/types.ts`)

The seven base SI dimensions as a plain record of exponents. Rational exponents (`1/2` for a square-root dimension) are supported. All dimension algebra is implemented as pure functions over this type.

### `TensorEngine` (`src/numerical/tensor-engine.ts`)

The compute contract. Implementations provide `fromNested`, `toNested`, `einsum`, `matMul`, `transpose`, `reshape`, and element-wise arithmetic. The optional `forwardGrad` / `reverseGrad` methods are the AD surface; `hasAutogradSupport(engine)` guards whether they are present.

### `evaluateNumerical` (`src/numerical/index.ts`)

The main numerical entry point. The entry point takes an `ExprNode` and a `NumericalInputs` bundle (mapping symbol names to concrete tensor values). The entry point then validates the AST and lowers the AST to engine calls via `lowering.ts`. The entry point returns a `NumericalResult` carrying the output value, inferred dimension, free indices, and any warnings.

---

## TensorEngine Architecture

The engine architecture follows a strict three-part structure:

**1. Interface** (`tensor-engine.ts`): The `TensorEngine` interface is the only engine contract the evaluator (`numerical/index.ts`) and the lowering pass (`lowering.ts`) use. `lowering.ts` imports no concrete engine class. `numerical/index.ts` re-exports no engine class; its evaluator code reaches an engine only through `getActiveEngine()` or the `EvaluateOptions.engine` override.

**2. Implementation**: One implementation exists:

- `MathTSEngine`: Wraps `@danielsimonjr/mathts-tensor`. Available via the `universal-physics-tensor/numerical/mathts-engine` exports subpath, and as the engine `getActiveEngine()` returns. Its AD delegates to `@danielsimonjr/mathts-autograd`.

**3. Conformance suite**: A parameterized test suite (`tests/numerical/engine-conformance.ts`, `ad-conformance.ts`) defines the behavioral contract an engine must meet. `engine-conformance.mathts.test.ts` and `ad-conformance.test.ts` run it against `MathTSEngine`. Any engine that passes the suite is a valid drop-in for `evaluateNumerical()`.

---

## Bridge Catalog Architecture

A catalog record in `data/bridge-catalog.json` is the equation. `src/bridges/catalog-load.ts` reads it through `src/core/data-file.ts`, which checks every data file against the schema beside it (`data/<name>.schema.json`) when it loads. `src/bridges/expr-parse.ts` builds the expression tree. `src/bridges/relation-eval.ts` evaluates it. `evaluateRelation` (`src/composition/evaluate-relation.ts`) is the public call.

`src/bridges/index.ts` exports `BRIDGE_EQUATIONS`, the projection of the catalog rows. Bridge metadata (`dimensional_signature`, `status`, `known_issues`, `type`, `formalKey`) lives on the record. `membership.ts` adjudicates bridge-vs-law membership mechanically, with the `rejected.ts` negative catalog as overlay (see [the catalog adjudication report](../archive/architecture/v0.8.0-catalog-adjudication.md)).

---

## Validation Pipeline

When a caller invokes `validate(node)`:

1. The recursive walker `infer(node, ctx)` traverses the `ExprNode` tree.
2. At each `symbol` leaf, the `dim` field is returned directly.
3. At each `op` node, the algebra functions (`multiply`, `divide`, `power`, `add`, `subtract`) are applied to the children's inferred dimensions. `add` / `subtract` additionally check that all operands share the same free-index signature (to prevent tensor+scalar mixups).
4. At tensor-aware nodes, specialized sub-validators handle index tracking and Einstein contraction (`computeContraction` in `tensor.ts`).
5. Dimensional mismatches are accumulated as violations in a mutable `violations: Violation[]` array on the context object. Structural errors throw instead, and `validate()` does not catch them. Examples are `FreeIndexMismatchError` (operands of `+`/`-` with different free-index signatures), `TensorInScalarOpError` (a tensor operand in a scalar-only op) and `IndexLabelCollisionError`. Each violation has a location (tree path string), expected and actual dimensions, and a human-readable note. Each violation also has an optional severity (`'error'` or `'warning'`).
6. `validate()` returns a `ValidationResult` with `ok`, `inferredDimension`, `freeIndices`, and `violations`. `ok` is `true` only when no error-severity violation is present and a dimension was inferred.

`evaluateNumerical()` calls `validate()` first and throws `NumericalBackendError` if `ok` is false — numerical evaluation on an invalid AST is not permitted.

---

## Automatic Differentiation Architecture

### Closure derivatives

`MathTSEngine` implements the optional `forwardGrad` and `reverseGrad` methods of the `TensorEngine` interface. These operate on **user-supplied function closures** of the form `(x: EngineTensor) => EngineTensor`. The caller wraps the computation they want to differentiate in a closure; the engine handles the bookkeeping.

- `forwardGrad(fn, x)` returns `{ value, jacobian }` — the Jacobian-vector product with unit tangent.
- `reverseGrad(fn, x, cotangent?)` returns `{ value, gradient }` — the vector-Jacobian product, defaulting to ones-like cotangent.

Both return `Promise`.

### Closure derivatives and expression trees

Engine AD returns numerical derivatives. To differentiate an expression tree, choose the path that matches the representation. In the lowering, `derivativeStrategy: 'computed'` (the default) on a `MetricTensorNode` treats a raw-tensor metric as constant, ∂g = 0. The exact derivative of a bridge's RHS AST is a separate numeric path, `bridgeGradientAST` (`src/diff/`), through MathTS `compileScalarGradient`.

### MathTSEngine delegation

`MathTSEngine` delegates `forwardGrad` and `reverseGrad` to `@danielsimonjr/mathts-autograd`. The UPT-level contract is the same; the implementation is in the separate `mathts-autograd` package which follows its own release cadence.

---

## Key Design Decisions

- **Dep-shape, not perf**: `MathTSEngine` is the engine because it exercises the boundary with the MathTS packages, not for performance. There is no fallback engine: the MathTS packages are required, and `getActiveEngine()` returns a `MathTSEngine` unless `setActiveEngine` replaced it.

- **No engine class on the root entry**: `MathTSEngine` is excluded from the main `src/index.ts` re-export surface. A caller reaches the engine through the `universal-physics-tensor/numerical/mathts-engine` subpath or through `getActiveEngine()`.

- **`christoffel()` builds trees, not values**: The Christoffel formula builder returns an `ExprNode` composite, not a number. This keeps it in the symbolic layer and makes the result inspectable, validatable, and extensible before any numerical evaluation.

- **Validator tracks index structure**: The validator tracks free indices (label + upper/lower count). `validateEquation` checks valence homogeneity across `=`. A transcendental argument that carries a dimension is a violation.

- **`'computed'` means constant in the lowering**: For a raw-tensor metric input, the lowering treats `derivativeStrategy: 'computed'` (the default) as ∂g = 0 and Γ = 0. The lowering neither finite-differences nor differentiates through the metric. Metric closures in `inputs.fields` take the curvature paths, which finite-difference the closures. This distinction matters for users who expect exact derivatives.

- **Bridge catalog and evaluator layers are separate**: A catalog entry in `BRIDGE_EQUATIONS` can exist without an evaluator. `BRIDGE_EVALUATORS` projects an evaluator for each relation that has one. (Per-bridge evaluator coverage is in `bridge-coverage-audit.md`; the layers remain architecturally distinct, and conflating them would give a misleading picture if they diverge.)

---

## Testing Strategy

`tests/` has one directory for each module of `src/`, and also `api/`, `architecture/`, `tools/`, `formal/` and `fixtures/`. `tests/numerical/` holds the engine conformance suite, which runs against `MathTSEngine`. `tests/api/` holds the public API stability snapshot (`public-surface.test.ts`). `tests/composition/probe/` holds the Product B expression-search tests and the Family B fixture tests. `TEST_COVERAGE.md` lists the source files that no test reaches and the details of each test file.

The public API snapshot test (`tests/api/public-surface.test.ts`) enforces that no symbol enters or leaves the public surface without a deliberate update to the snapshot. It checks both runtime value exports (`Object.keys(root)`) and type-only exports (via source-text grep on `src/index.ts` and `dist/index.d.ts`).

The suite also includes fast-check property tests (e.g., dimension-algebra and composition properties). The `test` job of `.github/workflows/ci.yml` builds the package, runs the strict whole-repo typecheck `tsc -p tsconfig.tests.json` and runs the full suite. It runs on pull requests and on pushes to `master`. Suite size and per-file coverage are generated, not stated here: see `TEST_COVERAGE.md`. Contribution conventions live in `CONTRIBUTING.md` at the repository root.

---

Dated historical records live in `docs/archive/architecture/`. See `OVERVIEW.md` for the high-level orientation. See `COMPONENTS.md` for the per-file component breakdown. See `DATAFLOW.md` for concrete data-flow traces. See `API.md` for the public API reference.

---

## Verification

Refresh the [repository graph](repo-tools/dependency-graph.json) with `bun run tools:deps`.
Run `repo-tools check . --docs=docs/architecture` to verify the claims.

| Claim | Value | Source |
|---|---|---|
| runtimeCircularDeps | 0 | `dependency-graph.json` `statistics.runtimeCircularDeps` |
| typeOnlyCircularDeps | 0 | `dependency-graph.json` `statistics.typeOnlyCircularDeps` |

Both claims cover the whole repository, tests and tools included. The project generator `bun run docs:deps` reads `src/` only. `DEPENDENCY_GRAPH.md` holds its counts. The `dependency-graph.json` in the Source column is the output of `repo-tools map`. The committed `docs/architecture/dependency-graph.json` is a different file, which `bun run docs:deps` writes for `src/`. The other statements of this document describe the source files that the text names, and the gate does not read them. `INTEGRATION_MAP.md` lists the parallel implementations.
