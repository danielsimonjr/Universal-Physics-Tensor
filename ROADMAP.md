# UPT Roadmap — from bridge catalog to verified physics atlas

The roadmap describes the atlas design and its acceptance criteria. [Section 7](#7-phase-status) indexes completed work and links to its evidence. See [ACTIVE.md](ACTIVE.md) for authorized tasks, [NOTES.md](NOTES.md) for measured outcomes and [CHANGELOG.md](CHANGELOG.md) for release history.

**Sources.** This roadmap is informed by three documents written 2026-09-20, in order of
revision:

1. *Physics as a Graph: Equations as Nodes, Bridges as Edges* — the seven-page draft. A survey
   of prior attempts (Bronstein cube, Inönü–Wigner contractions, categorical physics, MMT/OMDoc,
   PhysLean, knowledge graphs, equation embeddings, AI Feynman), the argument that "one vector
   space of physics" is the wrong container, a proposal for a typed category with seven edge
   kinds, and a worked 16-equation poster graph.
2. *Physics Equation Atlas — Research proposal for a verified network of physical models* — the
   revised proposal. Keeps the survey and the poster, corrects fifteen over-strong claims
   (Appendix A of that document), fixes the record model (Statement / Model / Context / Bridge /
   Evidence), the eight relation types, the validation workflow, and a five-phase pilot plan.
3. *Physics Equation Atlas: Blueprint v2* — the design and research plan. Sharpens the unit of
   knowledge into the sequent `Γ ⊢ P within M`, adds first-class `Regime` records on dimensionless groups, the
   composition table with "no composite claim" as the default, the `(K, δ)` affine algebra of
   approximation error, evidence tags instead of a score, the oscillator pilot (five bridges,
   one rejection, fifteen executable checks in a companion `verify_pilot.py` that is **not in
   hand** — fourteen are enumerable from the Blueprint text), the invalid-bridge taxonomy, and
   a six-phase roadmap with exit criteria.

Where the three disagree, Blueprint v2 wins. Where Blueprint v2 disagrees with a repo
invariant (`AGENTS.md`, the second audit in
[`Scientific-Bridge-Discovery-v1.md`](docs/planning/Scientific-Bridge-Discovery-v1.md) §0.2),
the repo invariant wins and the deviation is recorded in §3 below.

---

## 1. How to read the atlas

| Question | Authoritative source | Limitation |
|---|---|---|
| What is the equation? | [Catalog](data/bridge-catalog.json) and [canonical registry](src/canonical/registry.ts) | Matching dimensions can leave a coefficient or function undetermined. |
| What does it mean? | [Models](src/atlas/model.ts), [statements and contexts](src/atlas/statement.ts) and [regimes](src/atlas/regime.ts) | Missing context remains unknown. |
| Which maps compose? | [Relation contracts](src/atlas/types.ts), [translations](src/atlas/translation-registry.ts) and [error bounds](src/atlas/path-bound.ts) | Check direction, the transported observable, the domain and the horizon. |
| What supports the claim? | [Derived evidence](src/atlas/derive-evidence.ts), [Lean manifest](formal/lean/manifest.json) and [measurement comparisons](src/bridges/confrontations.ts) | Mathematical proof, physical interpretation and empirical support answer different questions. |
| How do I challenge it? | [Verification pilot](docs/planning/Unproven-Bridges-Lean-Feasibility.md), [study protocol](docs/research/atlas-benchmark-preregistration.md) and [results](docs/research/atlas-study-results.md) | Report abstentions, negative results and uncertainty alongside successful checks. |

The [proposal comparison of 2026-09-20](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/5948bc282eccc357a2576f8b346c8a3f997cd9b4/ROADMAP.md#1-where-upt-stands-against-the-proposal) explains the original design choices.
The [identification study](docs/research/pi-instrument-results.md) found no genuine new identification in its adjudicated sample. The [invalid-bridge study](docs/research/atlas-study-results.md) did not demonstrate superiority to the language-model baselines. These are distinct experiments.

## 2. Decisions carried from the proposal

These are adopted as design constraints for every phase. Each is a proposal decision restated
against UPT's vocabulary.

1. **Models, not equations, are the unit.** The same equation appears in unrelated models; one
   model has many equivalent equations. `CanonicalEquation` keeps its identity; a `Model`
   record is added above it.
2. **Relation type is a contract, not a label.** Eight types: derivation, exact equivalence,
   restriction, approximation/limit, coarse-graining, analytic continuation, structural analogy,
   deformation/quantization. Each names what must be recorded for the edge to be admitted.
   Conjecture and validation status stay separate from type.
3. **Undefined composition by default.** The composition table (Blueprint v2 §4.2) says which
   type pairs compose and to what. Every other pair returns "no composite claim". Silence is
   safer than a manufactured conclusion.
4. **Regimes per model family, on named dimensionless groups.** No global manifold of physics.
   A regime is a set of inequalities on groups the Buckingham engine can derive from the
   family's dimension matrix.
5. **Approximation edges carry `(K, δ)`, a norm, a domain, and a horizon.** They compose as
   `(K₂, δ₂) ∘ (K₁, δ₁) = (K₂K₁, K₂δ₁ + δ₂)`. A bound without a horizon is rejected at
   admission. A bridge lacking `K` can end a chain but not sit in the middle of one.
6. **Evidence is a vector of tags, never one score.** `proposed · reviewed · dimension-checked ·
   convention-checked · symbolically-checked · numerically-supported · formally-proved ·
   empirically-supported(regime) · contradicted · unresolved`. Mathematical validation and
   empirical adequacy are separate records.
7. **Counterexamples are part of a bridge.** What breaks it, and how, is what separates a
   transformation from a resemblance.
8. **Associations are not bridges.** Shared constants (π, ħ), shared symbols, shared
   mathematics, and historical influence live in a separate layer and never inflate
   connectivity.
9. **Conventions are first-class and mechanically checked.** Sign of work in the first law,
    capacitor charge sign,
   metric signature, Fourier normalization, SI vs Gaussian charge.
10. **Authority rule.** Rules, search, and language models propose. Only independent validation
    promotes. Numerical agreement is scoped evidence, never proof. UPT's firewall already
    implements this; every phase preserves it.
11. **Gradual verification.** Requiring proof at entry is what stalled earlier formalization
    efforts (Wiedijk). Records enter as `proposed` and climb.
12. **Embeddings last.** Retrieval instruments whose quality is measured against a task, added
    only after a benchmark and a typed-search baseline exist.
13. **Start deep and narrow.** One family across five relation types tests the contracts. A
    hundred exact derivations would not.
14. **"Unresolved" is principled.** Expression equality is undecidable in general (Richardson),
    so a symbolic check may legitimately fail to decide. A timeout is `unresolved`, not `false`.

---

## 3. Repo invariants that constrain how the proposal lands

Blueprint v2 was written for a fresh Python-and-git project. UPT is not that, and the
following are binding (from `AGENTS.md` and the discovery plan's second audit):

| Proposal says | UPT does instead | Why |
|---|---|---|
| SymPy, NumPy/SciPy, `verify_pilot.py` | Vitest witnesses in TypeScript; symbolic checks via `@danielsimonjr/mathts-expression` (a required dependency), reporting `unresolved` when the simplifier cannot reduce a difference | No Python in the codebase. |
| YAML records, one per file | One schema-checked JSON record for the catalog (`data/bridge-catalog.json` with its JSON Schema under `data/`); TypeScript modules under `src/canonical/entries/` for the canonical equations | A schema-checked data file is already the record; YAML adds a parser dependency. |
| Formal statements | [Lean sources](lean/) are checked by the pinned [CI workflow](.github/workflows/ci.yml). | A `formalRef` covers only the reviewed statement. |
| Property-graph / RDF view, explorer web pages | `upt map` extensions and CLI reports; RDF/JSON-LD as an *export* only | In-package UI is parked in `Future-Production-Hardening.md`; no interactive viz here. |
| Frontier-LLM baselines with a CAS tool | Run out of process; results land in `docs/research/` with the reproducer command | Untrusted external engines are plugins, never in-tree. |
| New `ScientificRelationRecord` envelope (discovery plan §3) and new atlas records | **One** additive overlay, not two. The discovery plan's `RelationKind` / `AuditState` / `EvidenceProfile` sketch and the atlas `Bridge` / `Evidence` record are the same object and must be reconciled in the Phase 1 design note. | Two overlays pointing at the same `BridgeEdge` is the "parallel UPT inside UPT" the second audit forbade. |
| Replace status with evidence tags | Derive evidence tags from the existing surfaces (validator, confrontations, rejections) beside `BridgeEquationStatus` / `EdgeConfidence`; never store them on a row, never adapt one type into the other | Eve forbade the `confidenceToStatus` adapter (`src/core/cell.ts`); existing epistemic types are not replaced (audit corrections #11 and #16). |
| Nested CLI (`atlas regime`, `atlas path`) | Flat verbs (`upt regime`, `upt path`, …), `FlagSpec`-parsed, `--json` envelope | The CLI is a flat registry; frozen verbs (`discover`, `candidates`, `ground`, `connectors`, `predict`, `confront`) are never hijacked. |
| No forced migration | Optional relation fields supplement the catalog and the canonical registry. | Preserve the behavior of callers that supply no relation. |
| Product A is "the discovery hypothesis" | Product A stays frozen. Link prediction over the typed graph is a separate study, and its held-out-recovery claim is the only one made | Audit corrections #1 and #17. |

---

## 4. Phases

Phase numbering does **not** match Blueprint v2 §9 one-to-one. The mapping: Phase 0 → BP 0
(package); Phases 1, 2, 3 → BP 1 (schema and corpus) split into overlay, regimes, and
hyperedges because each lands on existing types; Phase 4 → BP 2 (checked bridges); Phase 5 →
BP 3 (benchmark) and Phase 6 → BP 4 + 5 (study and release). The [workflows](WORKFLOWS.md) define the review, test and release procedures.

### Phase 0 — Pilot package: the oscillator family

**Goal.** Prove the five relation contracts on one family where curation is cheap and every
contract is exercised, before designing types for all of physics.

**Deliverables.**

- `src/atlas/` (new, off the public barrel; subpath `universal-physics-tensor/atlas`):
  minimal `Model`, `Regime`, `AtlasBridge`, `Witness` types sufficient for the pilot only.
- Five bridges plus one rejection, each backed by a passing vitest witness ported from the
  checks the Blueprint text names (thirteen in §6 — 1, 1a, 1b, 2, 2b, 7, 7b, 8, 8b, 9, 3, 4,
  5 — plus the check-6 associativity witness in §4.3; the Blueprint's `verify_pilot.py` has
  fifteen, and the fifteenth is unidentified until that script is obtained). Witness ids below
  are the Blueprint's:

  | # | Bridge | Type | Key content | Witness |
  |---|---|---|---|---|
  | 1 | Spring ↔ LC circuit | exact equivalence | `u = x/x₀` or `q/q₀`, `τ = ω₀t`; both give `u″ + u = 0`; `m↔L`, `k↔1/C` | 1, 1a, 1b (substitution identity; inverse scale maps and initial conditions, per the revised proposal §5) |
  | 2 | Damped spring ↔ RLC | equivalence with side condition | `u″ + 2ζu′ + u = 0` iff `b/√(mk) = R√(C/L)` | 2, 2b (adding `R` to bridge 1 breaks it) |
  | 3 | Pendulum → linear oscillator | approximation, non-uniform in time | leading relative period error `θ₀²/16`, with a separate bound for the full period error | 7, 7b (0.002506 vs 0.002500 at 0.2 rad; horizon `0 ≤ t < 4T₀/θ₀²` for positive amplitude) |
  | 4 | Damped oscillator, `m → 0` | singular limit | order drops 2→1; boundary layer `~m/b`; velocity initial condition cannot be imposed on the reduced model | 8, 8b (roots → `−k/b` and `≈ −b/m`; lost initial condition) |
  | 5 | Mass–spring chain → wave equation | coarse-graining | `c² = κa²/m`; dispersion error `(qa)²/24`; information above `q ≈ π/a` lost | 9 (dispersion relation vs continuum) |
  | ✗ | Cubic spring ↔ linear LC | **rejected** | `ε = βx₀²/k` survives nondimensionalization and depends on amplitude | 3 (Buckingham group survives) |

- One complete record (the spring↔LC bridge) with every field the Blueprint's
  `bridge_spring_lc.yaml` carries, as a TS module and as a JSON export under `data/atlas/`.
- Two supporting witnesses used later by the poster index: the chirped Gaussian
  `σₓσₚ = (ħ/2)√(1 + 16α²s⁴)` (a Gaussian density alone does not saturate the bound), and the
  `t = −iτ` substitution turning Schrödinger into `∂_τφ = (ħ/2m)∇²φ − Vφ/ħ`.
- The `(K, δ)` composition law as a pure function with its associativity witness
  (`(1, 0)` identity; `(K₂K₁, K₂δ₁ + δ₂)`).
- The regime records for the family: inequalities on `ζ`, `θ₀`, `ε`, `qa`, `mk/b²`, each traced
  to the family's dimension matrix via `buckingham.ts`.

**Exit criteria.** Reproduces from a fresh `bun install --frozen-lockfile && bun run test`.
Existing suite count unchanged or higher; no public-API change. Independent physicist review
and per-bridge curation cost are not exit criteria (owner, 2026-10-01).

**Explicitly out.** No changes to `BridgeEdge`, `composeEdges`, or the catalog. The pilot is
allowed to be throwaway if Phase 1 shows the types were wrong.

### Phase 1 — Relation contracts as an additive overlay

**Goal.** Give every edge a relation type with a contract, evidence as a tag vector, a
conventions record, and the composition table, without replacing any existing type.

**Deliverables.**

- `RelationType` union (eight members) and per-type required-content interfaces. Adds an
  optional `relation?: RelationContract` to `BridgeEdge`; existing 41 edges stay `undefined`.
- `EvidenceTag` union and `evidenceTags?: ReadonlySet<EvidenceTag>` beside (never instead of)
  `EdgeConfidence` / `BridgeEquationStatus`. Tags come only from artifacts on the record
  (`src/atlas/derive-evidence.ts`). `dimension-checked` needs a witness of kind `dimensional`,
  which `Witness` does not have, so it does not fire. `empirically-supported`, `reviewed`, and
  `unresolved` are in the union and are not emitted. `contradicted` comes from an unresolved
  counterexample, and a `not-a-bridge` verdict does not force it.
- `Conventions` record (heat/work sign, metric signature, Fourier normalization, unit system,
  capacitor sign) on `CanonicalEquation` and `AtlasBridge`; a convention-mismatch check that
  fires on composition and on `upt recover`.
- `Association` record type and registry, distinct from `BridgeEdge`; the shared-constant
  links `upt discover` already rejects as coincidences are the seed population.
- `counterexamples?: readonly Counterexample[]` on the bridge, cross-linked from
  `bridges/rejected.ts` rather than duplicating it.
- The composition table as `composeRelation(a, b): RelationType | 'no-composite-claim'`;
  `composeEdges` consults it when both operands carry a `relation` and throws a new
  `UndefinedCompositionError` (sibling of `DomainViolationError`) on the default row. Edges
  without a `relation` compose exactly as today, so no existing test moves.
  **Deliberate deviation:** a pure type-pair matrix is a conservative under-approximation of
  Blueprint v2 §4.2. Three of its rows are conditions on edge data, not on types
  ("analytic continuation ∘ X only if X preserves the analyticity domain"; "analogy ∘
  derivation: transport only for statements written entirely in preserved structure";
  "exact ∘ approximation needs `K` for the exact map"), and "limit ∘ quantization is never
  the identity" is a statement about the composite, not that it is undefined. The matrix
  returns `'no-composite-claim'` for all of these. Phase 2 did not widen the table. `norm`
  already existed as a mandatory string. Widening remains a reviewed act, and the table's
  test is a test of that conservative reading, not of "every row of §4.2".
- Reconciliation of the discovery plan §3 `ScientificRelationRecord` sketch with this overlay
  into one type, recorded in the design note, so Product B and the atlas share it.

**Exit criteria.** Every field on every existing record is either audited or marked
`not-yet-audited`; zero fabricated assumptions (Eve spot-checks a random sample against the
cited sources). Coverage report distinguishes schema / audited / verified. The five pilot
bridges re-register through the overlay unchanged.

### Phase 2 — Regime records and error-carrying paths

**Goal.** Make "at my operating point, which models are valid, and where does each stop" a
query, and make path error a computed bound.

**Deliverables.**

- `Regime` as inequalities on named dimensionless groups, per model family, each group
  traceable to the family's dimension matrix. `ValidityDomain.predicate` remains for edges
  that have not been re-expressed; a `regime?: Regime` field is added beside it.
- `ApproximationBound.uniformity` is required (`readonly string[] | null`). `boundPath`
  returns `uniformity-unanalysed` and no number when any bound on the path has `null` or
  `[]`. Construction does not throw. `norm` is a mandatory string; it was not added here as
  an optional field. Admission rejects an approximation bound without a horizon.
- `(K, δ)` on approximation edges. A path bound is `boundPath`, not `propagateUncertainty`.
  `propagateUncertainty` does not implement the uniformity gate. The composition table was
  not widened.
- Use `upt regime <family>` to inspect uncovered samples and interval overlap on shared coordinates. [Compare pendulum and spring periods](docs/user/catalog.md#comparing-predictions-in-a-shared-regime) in a common norm, domain and clock using an explicit tolerance.
- `upt map` gains `--relation=<type>` and `--evidence=<tag>` filters.

**Exit criteria.** The oscillator family's regime space renders from the CLI; the pendulum
bridge's horizon is enforced (the exclusive cutoff `4T₀/θ₀²` is `16T₀` at 0.5 rad); the GR
evidence spine's three tests (perihelion, light deflection, Shapiro delay) are re-expressible as regime inequalities on
`r_s/r` and `v/c` without changing their confrontation numbers.

### Phase 3 — Hyperedges, models, and the poster as a typed index

**Goal.** Record derivations with several premises, add the `Model` record, and ship the
16-equation poster as an educational index with its supporting nodes, correctly typed.

**Deliverables.**

- `Statement` (`Γ ⊢ P within M`) and `Derivation` hyperedge (premise statements → one
  conclusion, with the context union — compatibility-checked, never pooling incompatible
  assumptions into one premise set (Blueprint v2 §5.2 step 2) — and side conditions). Composition of exact hyperedges is
  the multicategory of Blueprint v2 §2.4; nothing else claims categorical structure.
- `Model` record: state space, dynamics, observables, parameters, boundary/initial data,
  symmetry group where known, regime. Canonical entries gain `model?: ModelId`.
- The poster's sixteen entries as `Statement` records with the essential qualification from
  Blueprint v2 Appendix A (e.g. entry 11 fails naively when fields carry momentum; entry 13
  needs `σ > 0`; entry 3 and entry 14 are `Association` only). Most already exist as canonical
  entries; the missing ones are added as L1 entries, and hidden nodes the graph demands
  (action principle, Noether, the full Maxwell system, the Lorentz group, the central limit
  theorem) are added as supporting statements.
- The poster's bridges, all fifteen Appendix A lines, typed as Appendix A types them:
  `10 → 9` restriction plus separate frame content in 9; `11 → momentum conservation`
  derivation for isolated particle systems (converse fails; translation symmetry gives the
  field-inclusive version under action and boundary assumptions); `1 ↔ energy conservation`
  via Noether for autonomous models, which defines neither heat nor a global energy in curved
  spacetime; `8 → 12` approximation (weak field, slow motion, near-stationary, negligible Λ)
  then restriction to a point source; `16 → 5, 10` approximation in `v/c`, regular, needing
  `E = γmc²`, `p = γmv`, `F = dp/dt`; `7 ↔ 16` **association** for the historical link only —
  the derivation route is a hyperedge {full Maxwell system, spacetime structure} → 16, never
  from 7 alone; `5, 16 → 8` constrain but do not determine (Einstein–Hilbert is a separate
  variational route); `6 ↔ 15` linearity preserves superposition, Hilbert-space kinematics
  supplies it; `4` derivation from the commutator and Cauchy–Schwarz, no time-dependent
  equation needed; `13 ↔ 4` a Gaussian *family* saturates the bound, a Gaussian density does
  not (Sprint 0 check 4); `6 ↔ 13` analytic continuation to the heat semigroup for
  self-adjoint, lower-bounded `H`, Gaussian kernel only when `V = 0` (Sprint 0 check 5);
  `2 → 13` two routes (central limit, maximum entropy), neither from Boltzmann alone; `2 → 1`
  needs a microscopic energy model, an ensemble choice, and definitions of heat and work;
  `6 → 10` Ehrenfest, exact for affine forces, approximate for localized packets, distinct
  from the singular `ħ → 0` limit; `3, 14 → *` association only.
- Original source expression kept beside the normalized AST on every new statement.

**Exit criteria.** `upt map --source=poster` renders the sixteen entries and their supporting
nodes with relation-type edges and association edges drawn differently; each bridge carries
the assumptions the Appendix names; the graph "predicts" the hidden nodes in the sense that
removing one leaves a premise dangling, and a test asserts that.

### Phase 4 — Verification workflow and checked bridges

**Goal.** Twenty admitted bridges across at least five relation types, each with a
reproducible witness, and the statement-fidelity safeguard applied to every formal reference.

**Deliverables.**

- The five-step workflow as code paths: parse-and-resolve (keep original beside normalized),
  applicability (dimensions, conventions, domains, side conditions: division needs nonzero,
  squaring adds solutions), relation check (symbolic via MathTS, numeric via
  vitest with convergence reported, formal via `formalRef`), statement fidelity, review and
  version.
- Symbolic checks use the MathTS expression layer. A timeout leaves a claim unresolved.
- Read a `formalRef` alongside its declaration, hypotheses, `covers`, `kind` and fidelity. Only a reviewed bridge statement is eligible for `formally-proved`. Properties and cross-checks have separate labels. Limits, reductions and derivation steps stay scoped to those components.
- Use the [verification procedure](WORKFLOWS.md#checking-the-verification-pilot) to distinguish an executed build and axiom audit from a skipped step.
- CI demotes a bridge whose witness fails: `symbolically-checked` is recomputed from witness results. `formally-proved` is recomputed from `kind` and `fidelity`, never from a witness and never hand-set.
- Families beyond oscillators: elementary diffusion and elementary waves (the proposal's
  first release scope), using the existing `fluids-waves.ts` entries as the L-layer.

**Exit criteria.** ≥ 20 bridges across ≥ 5 relation types, every one with a witness; ≥ 5 with
a reviewed `formalRef`; zero bridges tagged `formally-proved` without a `formalRef`.
Per-bridge curation cost is not an exit criterion (owner, 2026-10-01).

### Phase 5 — The invalid-bridge benchmark

**Goal.** Evaluate invalid-bridge rejection independently of quantity-identification and expression-recovery tests.

**Protocol.** Separate public inputs from scorer-only answers. Hold out a complete family and include renamed variables and equivalent syntax. Cover missing premises, domain and convention errors, notation collisions, dimensional coincidences, non-uniform limits, false inverses and analogies presented as equivalences.

**Acceptance criteria.** Register thresholds, sample size and the held-out family before scoring. Report false promotions, paired differences, confidence intervals, recall at depth ten and abstentions. The [pre-registration and amendments](docs/research/atlas-benchmark-preregistration.md) govern the interpretation of the [study results](docs/research/atlas-study-results.md). Agreement between model raters cannot establish agreement between independent human physicists.

### Phase 6 — Study, scoped release, and the discovery hypothesis

**Goal.** Compare methods under declared assumptions, expose model qualifications and make independently useful API contracts available.

- The [study](docs/research/atlas-study-results.md) compares the atlas to local language models. Report the exact baseline and scoring conditions. Restrict performance claims to the comparison actually run.
- [Link prediction](docs/research/atlas-link-prediction.md) holds out known bridges. Treat hubs and gaps as hypotheses about the representation.
- The [atlas export](data/atlas/atlas.json) carries stable identifiers. Use `upt map`, `upt regime`, `upt path` and `upt atlas <id>` to inspect the records.
- The [namespace decision](docs/decisions/atlas-tier1-namespace.md) requires stable contracts, independent tests and closure under type references for API-quality promotion. Benchmark-dependent claims require separate evidence.

**Acceptance criteria.** The exported [public namespace](src/atlas/public.ts) must remain usable without research fixtures. Report a negative study outcome even when the API contract passes. The [study protocol](docs/research/atlas-benchmark-preregistration.md) records how its criteria were applied.

## 5. What this roadmap does not commit to

- **A global manifold of physics, or "one vector space".** Rejected by all three source
  documents. Dimension space is the only literal vector space here, and UPT already has it.
- **Machine discovery of new physics.** A gap in the graph motivates a look; it establishes
  nothing. "No credible candidate found" is a successful outcome (discovery plan §0.1 #20).
- **Any composite claim the composition table does not define.** In particular limit followed
  by quantization is never the identity (Groenewold–Van Hove).
- **A proof assistant in the runtime package.** Lean checks run in CI.
- **An in-package interactive explorer.** The [workbench design](docs/planning/Workbench-Stack-Proposal.md) separates presentation from calculation.

- **Replacing `BridgeEquationStatus`, `EdgeConfidence`, `EpistemicStatus`, `VettedCandidate`,
  or `AdjudicationVerdict`.** Overlay only.
- **A staffing or delivery date.**
- **A fixed family count.** Each family needs meaningful witnesses and failure cases.

- **Not carried, by choice:** OpenMath / Content MathML syntax trees (UPT's `ExprNode` is the
  syntax tree) and Wikidata symbol identifiers; assisted-authoring hours-saved measurement;
  Lean4PHYS / LeanPhysBench positioning; the Bronstein-cube caveat that its corners are
  regimes, not eight theories (the §Sources survey entry is the draft's, uncorrected);
  spectral-gap undecidability as an argument. None of these changes a phase.

## 6. Risks specific to landing this in UPT

| Risk | Mitigation |
|---|---|
| Two overlays for one edge (discovery plan §3 and the atlas record) | Phase 1 design note reconciles them into one type before code; Adam vets the reconciliation. |
| Fabricated relation types or assumptions during migration | `undefined` / `not-yet-audited` is the default; Eve samples migrated records against sources. |
| Composition-table change breaks existing graph tests | Edges without a `relation` retain their original behavior; the table only fires when both operands carry one. |
| Formal-reference theatre (a `formalRef` to the wrong statement) | Fidelity field is required; `unreviewed` never contributes a `formally-proved` tag. |
| Benchmark built by the schema authors | The human study was dropped (owner, 2026-10-01). The harness remains. Model-rater agreement, where already reported, is model agreement. |
| Curation cost swamps the project | Per-bridge person-hours are not an exit criterion (owner, 2026-10-01). |
| Graph statistics misread as physics | Every hub/gap figure reports its filters and coverage and is labelled a hypothesis about the representation. |
| Documentation drifts | Use the generated verification summary, cite the underlying evidence and track follow-up work separately. |

## 7. Phase status

The completed engineering work is archived below. A check mark records the deliverable. [Amendment 12 (2026-09-24)](docs/research/atlas-benchmark-preregistration.md#8-amendments) records the owner’s acceptance of the reported results, including unmet criteria. Research outcomes and retired study gates stay with their sources.

- [x] **Oscillator pilot** · [model family and witnesses](src/atlas/oscillators/)
- [x] **Relation overlay** · [contracts](src/relations/) and [citation review](docs/research/phase-1-citation-check.md)
- [x] **Regimes and error transport** · [path bounds](src/atlas/path-bound.ts)
- [x] **Models and poster index** · [poster controls](tests/atlas/poster.test.ts). [Blueprint Appendix A](docs/planning/Atlas-Phase-3-Design.md#poster-source-and-fidelity) specifies the identities and direction 8 → 12. The [pilot controls](docs/planning/Atlas-Phase-0-Design.md) distinguish the fourteen source checks from the local integration control.
- [x] **Verification workflow** · [manifest](formal/lean/manifest.json) and [verified pilot](https://github.com/danielsimonjr/Universal-Physics-Tensor/issues/903)
- [x] **Invalid-bridge harness** · [protocol](docs/research/atlas-benchmark-preregistration.md). The [owner decision of 2026-10-01](ACTIVE.md#closed-sprints) retired the human study gates.
- [x] **Study reporting and public API (S6.7)** · [measured results](docs/research/atlas-study-results.md), [namespace decision](docs/decisions/atlas-tier1-namespace.md) and [root export](src/index.ts)

### Generated coverage

<!-- readme-status:phase4 -->Atlas reviewed `formalRef` is 10, kind `bridge`, which meets the ≥5 gate. Catalog kind `bridge` is 119. Catalog references that stay a reduction, a limit, or a derivation-step are 19 and do not light `formally-proved`. Catalog cross-check `formalRef`s are 2. Catalog property `formalRef`s are 4. Only kind `bridge` lights `formally-proved`. The catalog path passes that reference, except an unadjudicated row stays `proposed`. <!-- /readme-status:phase4 -->

## 8. Related work

- [x] [Hybrid retrieval](src/atlas/benchmark/) ranks candidates separately from verification.
- [x] [Probe-searchable gaps](docs/design/tier-8-probe-searchable-gaps.md) and [cross-family paths](docs/design/tier-10-cross-family-path.md) have distinct eligibility rules.
- [x] [Dependency-ordered verification](docs/planning/Unproven-Bridges-Lean-Feasibility.md) separates proved components from physical assumptions.

The [owner ruling of 2026-10-09](NOTES.md) gives the criteria for composition phases B–D. Consult the [archived implementation plan](docs/archive/planning/Atlas-Roadmap-Implementation-Plan.md) for the design rationale and the [tracking index](ACTIVE.md#tracked-follow-ups) for unresolved items.
