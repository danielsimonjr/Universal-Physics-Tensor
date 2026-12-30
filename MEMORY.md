# MEMORY.md — stateless facts (nothing here carries an "as of")

The law is `AGENTS.md`. Anything with a date, a version, or a count that will change belongs in
`NOTES.md` — **not here**. This file is what stays true regardless of when you
read it.

## Names and shapes

- Repo `universal-physics-tensor`. Default branch is **`master`**, not `main`. **Direct-push
  workflow** for local work, no human PR flow; cloud and agent sessions land through auto-PRs.
- The atlas public surface is a **namespace facade** — `export * as atlas from './atlas/public.js'`
  — added *alongside* the existing named exports in `src/index.ts`, changing none of them.
- `src/atlas/public.ts` is the **single list** of public atlas names. The count is **derived from
  that file by the test and stated nowhere else**, so a list and a number cannot disagree.
- Witness kinds are **numeric** and **CAS**. They are counted separately.
- Tiering intent: promote only what is stable, defer what is in flux, keep benchmark and
  prediction internals internal.

## Stack

- **TypeScript, the native compiler** (the version is `package.json`'s). It ships **no JavaScript
  compiler API**, so a test cannot `import ts from 'typescript'`; scan source text instead, with controls.
- Node is the shipped runtime. ESM (`"type": "module"`): relative imports must include the `.js`
  extension.
- **Bun** is the local and CI package manager and script driver (`bun install`, `bun run …`).
  **Node remains what the published library runs on.** Do not replace `node` in script bodies with
  `bun`; `bun run` already drives them.
- Test runner: **vitest**. No Python in the codebase. The library's Node floor is `engines.node`,
  which is at least the floor every `@danielsimonjr/mathts-*` dependency declares
  (`tests/tools/package-deps.test.ts`). The suite's floor is `tests/helpers/node-floor.ts`
  (`tests/node-floor.test.ts`); CONTRIBUTING.md states both.
- **Required dependencies:** the `@danielsimonjr/mathts-*` packages (core, expression,
  functions, matrix, tensor, autograd). The library does not
  start without them. `yaml` (an exact version, no range) is the one other runtime dependency. It
  parses `models.yaml`, and the reader loads it with a dynamic `import()` only when a command needs a
  model.
  `@viz-js/viz` (SVG map rendering) stays an optional peer and must degrade when absent.
- The lockfile is **`bun.lock` only** (no `package-lock.json`). **The repository root runs
  `package-ecosystem: bun` in `.github/dependabot.yml`**. Each benchmark in `bench/` is a `test()`
  that runs the `bench` fixture, so the test timeout also stops a benchmark. Do
  NOT add an `npm` entry: its job aborts at file fetching on a `bun.lock` root and proposes nothing.
  Check any change to that file by watching ONE Dependabot run; a parser failure is immediate. A
  manual bump is `bun outdated`, `bun update <pkg>`, then commit the regenerated `bun.lock`.

## Source map

Top-level layout; each subsystem's local `README.md` has depth.

| Path | Purpose |
|---|---|
| `src/index.ts` | Public-API manifest (every `@public` symbol). **`MathTSEngine` is intentionally NOT re-exported here**; it is reachable only through the `universal-physics-tensor/numerical/mathts-engine` subpath. |
| `src/core/` | `UniversalTensor`, runtime law/bridge/emergent-phenomenon types (`tensor.ts`, `types.ts`). |
| `src/core/models-file.ts` | The one reader of `models.yaml` (package root; `UPT_MODELS_FILE` names another file): `readModelsFile`, `loadRole`, `resolveRole`, `ModelsFileError`. No other source file holds a model name or a model host (`tests/tools/model-names.test.ts`). The file is read at each use, by the code that needs a model only, and the parser loads then (`tests/cli/models-file-lazy.test.ts`). A flag or an environment variable of a tool wins over the file; a missing value is an error that names the path. |
| `src/core/mathts-read.ts` | The one reader of a typed MathTS result (`numberFrom`, `numberMatrixFrom`): a `typeof` check that throws a `TypeError` naming the MathTS function, never a cast. |
| `src/core/compare.ts` | The one owner of relative comparison (`relDiff`, `symmetricRelDiff`, `withinRel`, `withinMixed`, `withinSymmetric`) and of codepoint ordering (`compareCodepoint`, `byKey`); each caller passes its own tolerance. |
| `src/core/format.ts` | The one owner of number text: `formatQuantity`, `formatExact`, `formatPercent`. |
| `src/core/hash.ts` | `sha256Hex`, the one SHA-256 every record, manifest and table hash reads. |
| `src/core/assignment.ts` | `splitAssignment`, the one `name=value` split; each caller keeps its own error class. |
| `src/bridges/` | The bridge catalog, projected from the record `data/bridge-catalog.json` (schema `data/bridge-catalog.schema.json`). `catalog-load.ts` is the one parser of the record and of a bridge id; `index.ts` exposes `BRIDGE_EQUATIONS` as `catalogEntries()`; `rhs-registry.ts` (`BRIDGE_RHS_BY_ID`) holds each relation's expression as an AST; `evaluators.ts` holds the closed-form evaluators projected from the relations (`run` checks the input contract, the carrier-sign policy and the domain, then evaluates the expression; no per-id branch); `relation-eval.ts` evaluates one relation and `holds.ts` reads its condition through MathTS; `confrontations.ts` holds the data confrontations and `confrontation-coverage.ts` their sorted projection `DATA_CONFRONTED_IDS`; `membership.ts` the bridge / not-a-bridge verdicts; `notices.ts`, `rejected.ts`, `input-contract.ts` and `catalog-adapter.ts` the rest. **Catalog ≠ graph:** catalog relations project to composition-graph edges (`CATALOG_GRAPH`), and two DIFFERENT sets must not be conflated: bridges with no AST (no `BRIDGE_RHS_BY_ID` entry) and bridges with no graph edge. The graph is sparse; most cross-cluster "links" are dimensional coincidences (`upt discover`, `docs/research/`), so the rank-6 tensor framing is aspirational about connectivity. |
| `src/dimensional/` | Scalar AST validator over the 7 base SI dimensions (L, M, T, I, Θ, N, J in `types.ts`'s `Dimension`; `NAMED_DIMENSIONS` adds named/derived shapes for `format()`). **`ast-types.ts` is the leaf module owning the `ExprNode` union and all node interfaces**; the origin modules re-export from it and keep only validation functions, which is what holds type-only circular dependencies at zero. `ast-builders.ts` is the single source of the `sym`/`dim` builders; `validator.ts` is the validation engine; `algebra.ts` the dimension calculus; `buckingham.ts` the exact-rational Buckingham-π enumerator (the float `nullspace` is not that basis); `units.ts` is the one unit reader (`readUnit`, `parseUnit`, `convertValue`, `readQuantityLiteral`) over exact scales from `exact-scale.ts`, rounded once, with MathTS `toSI` only as a test's second method, and the `Dimension` record stays; the product splits of a glued token come from MathTS `Unit.readingsWithSource`, and `units.ts` reads each factor from its source text and keeps the reading policy (`tokenWays`, the one-factor reading, the prefix rule, the ambiguity refusal); `bridge-check.ts` houses `inferDimensionForBridge` and `EXPECTED_DIMENSION_BY_BRIDGE`; `dimension-inference.ts` the single-unknown `inferUnknownDimension`; `connection.ts` (Christoffel) requires dimensionless (geometrized) metrics. |
| `src/dimensional/scalar-lowering.ts` | `toScalarNode`, the one lowering of a scalar `ExprNode` to a MathTS `ScalarNode`; the tree goes to the MathTS scalar builder unchanged. `evalExpr` and `bridgeGradientAST` read it. |
| `src/dimensional/ast-leaves.ts` | The one scalar-leaf walk (`forEachScalarLeaf`, `mapScalarLeaves`) and the one literal rule (`isDecimalLiteral`, `literalValue`: `1e3` is a literal, `0x2`, `''` and `Infinity` are not). |
| `src/composition/` | The composition-graph layer. `edge.ts` defines `BridgeEdge` and the validity domains; `catalog-graph.ts` builds `CATALOG_GRAPH` from `catalogRelations()` (the relation projection of the catalog); `quantities.ts` reads `data/quantities.json` into the `Quantity` registry; `canonical-graph.ts` projects the canonical registry the same way. `axes.ts` is the **extensible tensor-axis registry**, the single source for the classification axes (each a typed union plus an `AxisSpec` entry; `GATE_AXES` = `AXES.filter(gated)`). `axis-audit.ts` (`auditAxisDiscrimination`) is the anti-inert-metadata gate: an axis stays UNGATED until it MEASURABLY fires on the funnel. The SI `Dimension` axis is NOT a registry axis. `bridge-analysis.ts` (linkage map, priority, orphan connectors); `discovery.ts`, `retrodiction.ts`, `identifiability.ts` (the vetting funnel behind `upt discover`); `compose-symbolic.ts`/`expr-simplify.ts` (symbolic composition); `canonical-graph.ts` (textbook-only graph, `--source=canonical`); `proposed-bridges.ts` (identity-consequence surfacer, firewalled `'unadjudicated'`); `graph-viz*.ts` (`upt map --format=mermaid\|dot\|svg`); `user-equation.ts` (`--equation` injection, never written to the catalog); `chain-candidate.ts` (`orderChainCandidates`: confirmation, then restatement, then a unique monomial, then an unfixed PhysJS.Dimensional shape, then a shorter chain, then the ordered edge ids). `descriptor.ts` (`getBridge` / `BRIDGE_DESCRIPTORS`) joins catalog metadata, the RHS AST, and `CATALOG_GRAPH` into one per-bridge view. `audit-coverage.ts` (`auditCoverage`) scans that graph for the grounding report and reads `DATA_CONFRONTED_IDS` from `bridges/`. |
| `src/composition/quantity-clusters.ts` | `clusterBySharedKeys` groups items through MemoryJS breadth-first traversal, preserving input order inside each component. |
| `src/core/memory-graph.ts` | Read-only MemoryJS projection for graph traversal, connectivity, link prediction and centrality. Each query builds its graph from the supplied records. |
| `src/composition/graph-structure.ts` | Structure of the quantity graph: layout communities (`communitiesOf`, Louvain, a drawing aid, never physics), derivation cycles (`derivationCycles`, strongly connected components of source→target) and hubs by betweenness (`rankHubs`, on demand). |
| `src/composition/own-equation-magnitude.ts` | `deriveOwnEquationMagnitudes`: the discovery magnitude gate's own-equation source. A quantity with no table value and no no-anchor constant takes an edge's own evaluation from table and constant values only (never the anchor), with σ propagated through the log-elasticities; refused above one decade or when two edges disagree. Gate order: table, no-anchor constant, own equation, anchor. |
| `src/composition/algebraic-equivalence.ts` | `equalUpToConstant`: MathTS `simplify` of `(A)/(B)` behind the normal-form hash; a non-constant answer is "not shown equal", never a proof of difference. |
| `src/composition/rational-exponent.ts` | `rationalize`: a double to a core `Fraction` under a stated denominator cap and tolerance, or a refusal; exponents and clean prefactors read it. |
| `src/composition/probe/` | **Product B** experimental expression/residual search (`upt probe`), orthogonal to Product A (`discovery.ts` / `VettedCandidate`). Native Buckingham monomial enumerator, MHC/holdout, budgets, corpus-relative novelty, optional NDJSON workers. Not re-exported from `src/index.ts`; subpath `universal-physics-tensor/probe`. Relation-link gaps are not searchable there; use `upt discover`. |
| `src/composition/probe/power-law.ts` | The probe's power law over the π-groups: the log design, its rank, and exponents rationalised with a bounded denominator. |
| `src/composition/probe/t-tail.ts` | `studentTwoSidedP`, the two-sided Student tail `2·studentTCDF(−|t|, ν)` (never `1 − cdf`). |
| `src/diff/` | Bridge parameter gradients: `bridge-ast-gradient.ts` (the exact derivative of the symbolic RHS AST through MathTS `compileScalarGradient`, returned synchronously; evaluators stay plain JS), `bridge-gradient.ts` (central finite differences over a `BridgeDiffSpec`; there is no engine-AD path over a spec, because `evaluate` returns a number, which carries no tape). |
| `src/cli/`, `bin/upt.mjs`, `src/cli-api.ts` | The `upt` CLI (reference in `cli/README.md`). `bin/upt.mjs` is a thin shim: it imports `dist/cli/main.js` and maps the returned exit code onto `process.exitCode` (not `process.exit`, so piped stdout is not truncated). All logic lives in typed `src/cli/`: the `FlagSpec` parser (`args.ts`) rejects unknown flags with exit 2; the command registry (`command.ts`, `commands/`); the `--json` envelope and non-finite-safe sanitizer (`output.ts`); `runCli` (`main.ts`, returns an exit code, never calls `process.exit`). `main.ts` is the one module that imports the `src/cli-api.ts` barrel; commands reach it only through the injected `CommandCtx.api`. A Kerr `--geodesic` with a non-positive mass or with `|a|` above GM/c² throws `CliError` (exit 1); a missing metric name stays `UsageError` (exit 2). Extend the barrel when the CLI needs a new internal module; never deep-import from `src/cli/`. |
| `src/cli/numeric-flag.ts` | The one grammar of a numeric flag value (`integerFlag`, `realFlag`); a token outside it is a usage error. |
| `src/cli/stored-results.ts` | The path of the stored witness results (`STORED_RESULTS_PATH`, `storedResultsFile`), so the record module imports no command. |
| `src/numerical/` | `TensorEngine` interface and `MathTSEngine`. AST→engine lowering in `lowering.ts`; geodesic RK4 in `geodesic-integrator.ts` and `null-ray-integrator.ts` calls MathTS `solveODESystem` with `dt` (classical RK4); `gl4-integrator.ts` stays the local symplectic integrator; covariant eikonal evaluator in `covariant-eikonal.ts`. `quadrature.ts` is the 16-point Gauss–Legendre rule whose nodes and weights are MathTS `rootsLegendre(16)`. |
| `src/numerical/finite-difference.ts` | `centralPartial`, the one central difference: it divides by the step the point actually took; each caller states its own step rule. |
| `src/numerical/schwarzschild.ts` | `schwarzschildRadius(M, G, c)`, read by every metric and closure that needs r_s. |
| `src/numerical/rk4-trajectory.ts` | `rk4Trajectory`, the one fixed-step RK4 run through MathTS `solveODESystem`; it takes exactly the steps asked for. |
| `src/atlas/` | Typed relations BETWEEN models, as opposed to the bridge catalog's relations between QUANTITIES. `types.ts` (`RelationType`, `EvidenceTag`, `Regime`, `ApproximationBound` with a mandatory machine `horizonHolds`, `AtlasBridge`, `AtlasRejection`); `error-algebra.ts` (`composeBounds`, `IDENTITY_BOUND`, `composeBoundPath`, outer-after-inner: `delta` accumulates as `outer.K*inner.delta + outer.delta`); `regime.ts` (π-groups via `buckinghamPi`, keyed by `PiGroup.formula`; dimensionless inputs are passed IN as zero-dimension variables and emerge as trivial groups, never synthesized separately, which would double-add them); the families `oscillators/`, `diffusion/` and `waves/` (a bridge may end in another family's model rather than redefine it); `family.ts` (`AtlasFamily`); `families.ts` (`ATLAS_FAMILIES`, built by `admitFamilies`, so every bridge passes `admitApproximation` at load: whole-atlas gates iterate this, never one family by name); `physjs-reviewed.ts` (the per-key reviewed-row pins `physjsFidelity` derives a reference's fidelity from; a key not in it is `unreviewed`); `witness-{symbolic,numeric,result,specs,artifact}.ts` (the runners and the registry behind `data/atlas/witness-results.json`, written only by `bun run atlas:witness-results`); `benchmark/` (the invalid-bridge benchmark); `public.ts` (the public set, reached as the root `atlas` namespace; everything else is `@internal` on the `universal-physics-tensor/atlas` subpath). **THE INVARIANT IS: NEVER THE BARREL.** `src/bridges/` and `src/composition/` must not import `src/atlas/index.ts`, which would close a cycle `docs:deps` reports. They may import individual atlas modules, types or values. A rule stricter than the invariant it protects gets silently violated by working code. |
| `src/atlas/text-overlap.ts` | The text predictor's word tokens, Jaccard score and ranking (`tokens`, `jaccard`, `rankBy`), read by link prediction. |
| `src/canonical/` | Canonical-equation registry: the textbook **L-layer** ground truth bridges are validated against. `canonical-equation.ts` owns `CanonicalEquation` (L0 dimensional / L1 scalar-AST / L2 field-equation fidelity, `epistemicStatus`/`freeDimensionlessGroups`, `restatesBridge`/`partnerBridges`); `registry.ts` the assembled array, accessors and coverage helpers; `dimensional-fields.ts` derives L0 fields from the Buckingham engine; `entries/` holds the equation modules; `seed-l-layer.ts` populates the tensor via `addLaw`. `residual.ts` puts an entry in residual form, `target − scalarAst`, the form a claim `lhs − rhs` is compared in. `normal-form.ts` is the structural hash (equal up to dimensionless *constants*; named non-constant stubs such as `ln⟨e^−βW⟩` stay distinct); `structural.ts` (`classifyStructure`) is the shared structural classifier: same dimension, that hash, and the F4 `restatesBridge` guard. A chain that matches a catalog right-hand side the registry did not pre-declare confirms that catalog id and writes nothing. A chain that matches a canonical equation whose `restatesBridge` names the bridge is a restatement. Any other chain receives a provisional `chain-` id, the edge ids in chain order, which `parseBridgeId` rejects and which is not a catalog id. `linkage.ts` calls that function and then runs numerical recovery (`classifyLinkage`/`scanLinkages`, surfaced by `upt recover`). Numerical agreement is not a confirmation. `composition/chain-match.ts` calls the same function. |
| `src/canonical/fixed-points.ts` | The one owner of "a constant times that one": the sample points (`fixedPoint`, `FIXED_POINT_EXPONENTS`), the ratio statistic (`constantRatio`) and `recoverMonomialPrefactor`; each caller passes its own scheme and tolerance. |
| `tests/fixtures/schwarzschild.ts` | Canonical GR fixture, extended each release (`gInverseFn`, `dgInverseFn` typed `dg[lambda][mu][nu]`). |
| `docs/specification/` | Formal spec: core Parts I–VI (theoretical foundation, catalog, algorithms, validation, advanced math, governance) and supplements (VII tensor algebra, VIII metric layer, IX composition Phase A, X curvature and field-equation layers, **XI proposed equations**, NON-NORMATIVE and unadjudicated). Its `README.md` is the index. |
| `docs/planning/` | Design and intent only. `v0.X.Y-{Design,Implementation-Plan,Review-Findings}.md` are per-release records. |
| `docs/architecture/` | Auto-generated dependency graph, hand-written architecture, and per-release audit reports (`benchmarks.md`, `bridge-coverage-audit.md`, …). |
| `bench/` | Vitest bench suites (sanity, AD, covariant eikonal, Schwarzschild geodesic). |
| `examples/` | Usage examples; `test-example.js` is the smoke entry. |

## Dimensional AST grammar

Scalar (operator-blind) `ExprNode` primitives: `symbol | op (* / + - ^) | integral (optionally
bounded) | derivative | transcendental (exp/ln/log/trig) | abs | dirac-delta |
variational-derivative`, plus the tensor and curvature node families (`CovariantDerivativeNode`,
`RiemannTensorNode`, …). Numbers are dimensionless symbols. The validator enforces:

- the `^` arity guard (base, exponent); a non-literal exponent is legal only on a DIMENSIONLESS base;
- transcendental arguments must be dimensionless (`exp(energy)` is rejected);
- a dimensionless literal zero in a sum is the additive identity, so `x - 0` has the dimension of `x`;
- switch exhaustiveness (`never` arm);
- integral and derivative shape guards;
- `validateInverseMetricPair` consistency between `g` and `g⁻¹` (emits `InverseMetricInconsistencyWarning`).

Round-trip invariant: every catalog entry's encoded RHS validates back to its registered
`dimensional_signature`, pinned by `tests/bridges/dimensional-signature-catalog.test.ts`.

## Bridge-encoding patterns

When encoding or reformulating a bridge, prefer these; they avoid grammar extensions:

- **Typed stubs** for transcendentals and operator-valued interiors: absorb `log`, `exp` and tensor
  contractions into one dimensioned symbol.
- **Squared form** to avoid fractional exponents (`S²`, `L² = Γt`, `Q_soft²`).
- **Ensemble-average stubs** for averaged exponentials (Jarzynski `⟨exp(-βW)⟩`).
- **Observational-bound dimensionless ratios** (GW170817 `|c_GW - c| / c`).
- **Integral primitive** for boundary integrals (BE-26 WKB, BE-44 soft-hair L²-norm).
- **Bridge reformulation**: replace a broken or contested formulation with the canonical literature
  form while keeping the bridge label. Precedents: BE-25 Penrose-Hameroff → IIT Φ_max; BE-16 →
  Landauer; BE-37 → Shapiro delay; BE-28 → Onsager σ (with a `⚠ CRITICAL WARNING` docstring: the
  encoded `σ = Σᵢ Jᵢ Xᵢ` is the *definiendum* of MEPP, not the variational maximization principle).

## Invariants that must keep holding

- The public surface is **closed under type references**: no public declaration may reference a
  non-public type. A private type reachable through a public one is a leak whatever the tag says.
  `tests/api/atlas-public-closure.test.ts` guards the atlas facade and
  `tests/api/root-public-closure.test.ts` the package root.
- The frozen-set hash is **bound by a test** to the LAST hash recorded in the pre-registration.
  When the set changes, that test **must go RED** until an amendment records the new hash. If it
  stays green, the change did not take.
- A **numeric** control asserts the wrong hypothesis is **refuted**. A **CAS** control can only
  assert **not checked** — a weaker guarantee, because the simplifier failing on everything
  would also produce it. Each control therefore carries a meta-check that the *true* claim
  resolves, and the two result kinds are never merged into one count.
- The public benchmark files never carry the answer; `kind` and `failureKind` live only in
  `tests/fixtures/atlas/benchmark/scorer/labels.json`.
- `evaluateFormula` and `CompiledFormula.evaluate` refuse NaN and non-numbers always, and refuse
  ±Infinity unless the caller passes `{ allowInfinity: true }`. Applied-case catalog `expr`
  outputs and checks pass that option (a parent integral that underflows to 0, or a check
  such as h_rad/h at vanishing h, emits `Infinity`, matching the deleted JS runners). Every
  other caller stays strict. Catalog `needs` on an output or check means that when every listed
  key is absent from the caller's inputs the engine sets the output to `null` and omits the
  check; an entry of the form `key=value` is unmet unless the input is present with that value
  (brownian-sphere's `drift` check declares `d=3`). A check record may name a `method` instead
  of an `expr` (exactly one of the two) for a value master's runner held as `NaN`, which the
  expr path refuses. Engine `mergeBindings` binds numeric intermediates including ±Infinity and NaN
  (null stays unbound), so a later expr that reads an overflowed value sees it rather than
  throwing `Undefined symbol`.
- `case-lumped-cooling`'s `parent_deviation` is the named method `lumpedParentDeviation`, not a
  catalog `expr`: at t/tau >~ 745 both theta and the series mean underflow to 0 and the deleted
  JS runner handed the caller `NaN` (silent), which the expr path's non-finite guard would
  turn into a throw. The method reproduces that NaN, and `Infinity` at t/tau ~ 740. `h_rad_max`
  is the named method `lumpedRadiativeConductance` using `Math.max(T0, T∞)`: 2-arg `max` is not
  in the grammar, and the abs-form `(x+y+|x−y|)/2` is not bit-equal to `Math.max`.
- `case-brownian-sphere` runs entirely through the engine (S8): `Re` is the named method
  `brownianReynolds` using `Math.max(√(k_BT/m), |v_s|)` (the abs-form is not bit-equal to
  `Math.max`); the Faxén polynomial in `D_parallel_m2_per_s` is a catalog `expr` (`^` maps to
  `**`; the dyadic ratios are exact). Named methods
  (`brownianLangevinMsdM2`, `brownianHydroMsdM2`, `brownianMemoryCorrection`, `brownianMemoryAbs`,
  `brownianWallPerpD`, `brownianWallMsdM2`, `brownianLangevinDeviation`, `brownianHydroCorrection`,
  `brownianHydroDeviation`, `brownianWallDeviation`, `brownianFaxenRange`, `brownianWallAbs`,
  `brownianWallStatic`) read the wired outputs. `memory_correction`
  and the three deviations stay methods because master returned `NaN` there (`rho_p ≳ 1e300`
  for memory; `{a_m:1e-30, T_K:1e300}` for the deviations). The wall checks `faxen-range`,
  `wall` and `wall-static` are methods because `(D_∥/D)` and `(D/D_⊥)` are Inf/Inf and
  `abs(wall_deviation)` is `abs(NaN)` in that regime; master divided by `faxenParallel(a/h)`
  and `brennerPerpendicular(h/a)` and reported `NaN` `holds: false` for `wall`. Catalog `needs` `key=value` is
  validated at load (exactly one `=`, key in parameters, finite numeric literal, no whitespace).
  The engine's `g_std` binding is the unit table's standard gravity, the same `convertValue`
  derivation as `G_STANDARD` (`tests/cases/unit-table-constants.test.ts` pins both equal);
  `engine.ts` cannot import `methods.ts`, which imports the engine. `sphereSeries` keeps a
  per-(Bi, Fo) last-value memo of a frozen object (`Object.is` keys, so `-0` and `0` miss);
  `sphereSeriesComputations` counts misses since load or `resetSphereSeriesMemo`.
  `hydrodynamicMsdRatio` throws when a ln-v edge overflows `Math.exp` (master hung at
  `t_s=1e308`). Catalog `regimeAt` resolves through `registeredCaseMethod` after
  `registerCaseMethods` (before `APPLIED_CASE_RUNNERS` is built).

## Where things live

- What shipped and when: `CHANGELOG.md`. What is in flight, and the authorization gate:
  `ACTIVE.md`. `docs/archive/todo.md` is the historical ledger. The current version: `package.json`. What is on the registry: the
  registry itself (`WORKFLOWS.md`, Release step 8).
- The Lean proofs are this repository's **`lean/`** (with `lean.lean`, `lakefile.toml`,
  `lean-toolchain` and `lake-manifest.json` at the root), outside the npm package. The Lean
  project requires Mathlib and the Physlib package (the library the owner calls PhysLean;
  repository `leanprover-community/physlib`). Both requires are firm. CI's `lean` job builds and
  axiom-audits it; the TypeScript library records a reviewed `formalRef` and does not run Lean.
  Theorem names stay `PhysJS.*`: Lean namespaces, not a dependency on the PhysJS repository.
- Peer and fleet context lives on the peer's machine. Ask rather than assume; two honest
  observers disagreeing usually means *different objects*, not a broken instrument.
