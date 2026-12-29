/**
 * Universal Physics Tensor Framework
 *
 * Computational framework for exploring unified physics through tensor formalism
 *
 * @packageDocumentation
 */

export { UniversalTensor } from './core/tensor.js';
// CODATA 2022 and SI constants
// The numerical, dimensional and bridge layers share src/core/constants.ts.
// See docs/archive/planning/v0.5.1-Implementation-Plan.md for the source conventions.
export {
  C_SI,
  G_SI,
  H_SI,
  HBAR_SI,
  K_B_SI,
  E_SI,
  ALPHA,
  M_P_SI,
  L_P_SI,
  T_P_SI,
  H0_SI,
  // v0.8.0 punch-list — promoted from the calibration-edges module
  M_SUN_SI,
  // IAU 2015 nominal solar GM. Not G_SI * M_SUN_SI.
  GM_SUN_SI,
  // v0.11 — electron mass (namespacing criterion-3 pin)
  M_E_SI,
  // canonical registry — Wien displacement constant (CE-wien)
  B_WIEN_SI,
} from './core/constants.js';
export type {
  TensorConfig,
  TensorIndices,
  PhysicalLaw,
  BridgeEquation,
  EmergentPhenomenon,
  PhysicalScale,
  Force,
  Symmetry,
  InformationMeasure,
} from './core/types.js';
export { PhysicalConstants } from './core/types.js';

// Typed tensor cells
// Use the `Cell` discriminant to distinguish laws, bridges and emergent phenomena.
export type {
  Cell,
  CellBase,
  CellConfidence,
  LawCell,
  BridgeCell,
  EmergenceCell,
} from './core/cell.js';
export { compose } from './core/tensor.js';

// Sparse semantic catalog
// Map catalog entries to cells and inspect rule violations before storing them.
export type {
  FluxDiagnostic,
  FluxReport,
} from './core/flux-rules.js';
export { FluxViolationError } from './core/flux-rules.js';
export type {
  CatalogEntryStatus,
  CatalogIngestionReport,
} from './bridges/catalog-adapter.js';
export {
  catalogToCells,
  scanCatalog,
  ingestCatalog,
  ingestionReportToFluxReport,
  CatalogIngestionError,
} from './bridges/catalog-adapter.js';

// Intelligent Index layer
// `UniversalIndex` identifies an axis. Share indices from `Axes` across
// `LabeledTensor` instances to specify which axes to contract.
export type {
  AxisName,
  UniversalIndex,
  UniversalIndexId,
  MakeIndexOptions,
} from './core/universal-index.js';
export { makeIndex } from './core/universal-index.js';
export type { AxesRegistry } from './core/axes-registry.js';
export { Axes } from './core/axes-registry.js';
export {
  LabeledTensor,
  LabeledTensorConstructionError,
  AxisMismatchError,
  IdentityConflictError,
  IndexNameMismatchError,
  RankPreservationError,
  AxisOrderError,
  AxisMergeError,
  AxisSplitError,
} from './core/labeled-tensor.js';

// Regime registration
// Built-in regimes register at import time. Callers can register additional regimes
// through the same mechanism. See the 2026-10-09 decision in NOTES.md.
export type {
  RegimeProvenance,
  RegimeValueBase,
  RegimeSpec,
} from './core/regime-registry.js';
export {
  defineRegime,
  defineScale,
  defineForce,
  defineSymmetry,
  defineInformation,
  defineDimension,
  defineTopology,
  lookupRegime,
  listRegimesByAxis,
  provenanceFor,
  attachRegimesToCell,
  getCellRegimes,
  RegimeCollisionError,
} from './core/regime-registry.js';
// Phase 4 wiring side-effect: installs the regime-consistency rule.
import './core/regime-rule-install.js';
// Phase 2 side-effect: pre-registers the 18 built-in regimes.
import './core/regimes-builtins.js';

// Finite differences for bridge parameters
// `bridgeGradientNumerical` evaluates a scalar formula at perturbed inputs.
// For a differentiable expression tree, use `bridgeGradientAST`.
export type { BridgeDiffSpec, BridgeNumericalGradientResult } from './diff/bridge-gradient.js';
export { bridgeGradientNumerical } from './diff/bridge-gradient.js';
// Gradients of symbolic bridge expressions
// MathTS `compileScalarGradient` differentiates the encoded right-hand side.
// Check that the expression represents the input dependence you need.
export type { ASTGradientResult } from './diff/bridge-ast-gradient.js';
export {
  bridgeGradientAST,
  bridgeGradientASTById,
  astDifferentiableBridgeIds,
} from './diff/bridge-ast-gradient.js';
/** Differentiable relations: Shapiro delay, perihelion advance, Hawking temperature, and the decoherence rate. */
export {
  SHAPIRO_DELAY_DIFF,
  PERIHELION_ADVANCE_DIFF,
  HAWKING_TEMPERATURE_DIFF,
  DECOHERENCE_RATE_DIFF,
  DIFFERENTIABLE_RELATIONS,
} from './diff/bridge-specs.js';

// Bridge catalog entries
// `BridgeEquationEntry` holds a catalog record with its status, known issues,
// references and dependencies. `BridgeEquation` describes a runtime bridge
// between two tensor regimes.
export { BRIDGE_EQUATIONS } from './bridges/index.js';
/** Request a caller-table confrontation. The catalog status does not change. */
export {
  requestCallerTableConfrontation,
} from './bridges/caller-table.js';
/** Types of a caller-table request and of its refusal or hit. */
export type {
  MeasuredCouplingRow,
  RunningProcedureRecord,
  RunningProcedure,
  CallerTableRequest,
  CallerTableRefusal,
  CallerTableHit,
  CallerTableResult,
} from './bridges/caller-table.js';
export type {
  BridgeEquationEntry,
  BridgeEquationStatus,
  BridgeIssueSeverity,
  BridgeIssueFixable,
  KnownIssue,
} from './bridges/index.js';

/**
 * Constants that stay on the package root, and `CarrierSignError`.
 * Per-bridge evaluate functions are not on this root.
 */
export {
  VON_KLITZING_SI,
  JOSEPHSON_CONSTANT_SI,
  LORENZ_NUMBER_SI,
  BCS_GAP_RATIO,
  LANE_EMDEN_OMEGA3,
  THOMSON_CROSS_SECTION_SI,
  M_PROTON_SI,
  CarrierSignError,
} from './bridges/index.js';
/**
 * One evaluation of a catalog id or a canonical id.
 * A sourced number is `kind: 'value'`. An unset coefficient is `kind: 'unset'`.
 * @public
 */
export { evaluateRelation, CoefficientUnsetError } from './composition/index.js';
/** The input errors {@link evaluateRelation} throws before any domain check; a domain failure is `DomainViolationError`. */
export {
  DuplicateInputError,
  InputTypeError,
  MissingInputError,
  NonFiniteInputError,
  UnknownInputError,
} from './composition/index.js';
/** A caller input that names a registered constant (`G`, `k_B`, `m_p`, …) is refused on every evaluation path. */
export { ConstantInputError } from './bridges/index.js';
/** The result of {@link evaluateRelation}. A value carries a public `Dimension`. */
export type { Evaluation, ExtraOutput } from './composition/index.js';

export type { EvaluatorSpec, EvaluatorParameter, ParameterAlternate, GeometryRole } from './bridges/evaluators.js';
/** An extra output an `EvaluatorSpec` returns beside its `value`. */
export type { CatalogEvaluatorOutput } from './bridges/catalog-types.js';
/** The input contract an evaluator's `run` checks before the domain, and what a caller asks `run` for. */
export type { ContractAlternate, EvaluationWant, InputContract, InputSlot } from './bridges/input-contract.js';
/** Build an input contract; throws when one spelling or alternate would bind two slots. */
export { inputContract } from './bridges/input-contract.js';

// Christoffel symbols and covariant derivatives
// Use `christoffel` to compose connection terms and `CovariantDerivativeNode`
// to represent a covariant derivative in an expression tree.
export { christoffel } from './dimensional/connection.js';
// CovariantDerivativeNode is re-exported from validator.ts (which holds the union);
// importing from there avoids creating a separate source-of-truth.
export type { CovariantDerivativeNode } from './dimensional/validator.js';

// Ricci tensor
// `ricci(R)` contracts the Riemann tensor to form R_μν = R^λ_{μλν}.
export { ricci } from './dimensional/curvature.js';
export type { RicciTensorNode } from './dimensional/validator.js';

// Einstein tensor
// `einstein(R, g, gInverse)` builds the composite G_μν = R_μν − ½ R g_μν.
// For a matter source, validate the field equation and evaluate the residual
// with `evaluateEinsteinEquationResidual`.
export { einstein } from './dimensional/curvature.js';
export type { EinsteinTensorNode } from './dimensional/validator.js';

// Second Bianchi identity
// `bianchiResidual(R)` returns the residual and evaluation functions for
// the cyclic identity ∇_{[λ} R_{μν]ρσ} = 0.
export { bianchiResidual } from './numerical/bianchi-residual.js';
export type { BianchiResidualNode } from './dimensional/validator.js';

// Killing vectors and conserved charges
// Use `verifyKillingEquation` to check ∇_μ ξ_ν + ∇_ν ξ_μ = 0 at a point.
// Use `evaluateConservedCharge` to evaluate Q = ξ^μ p_μ along a geodesic.
export {
  verifyKillingEquation,
  checkKillingEquation,
  evaluateConservedCharge,
} from './numerical/killing.js';
export type {
  KillingEquationOptions,
  KillingEquationCheck,
  ChristoffelAccess,
} from './numerical/killing.js';

// Fixed-step RK4 geodesic integration
export {
  integrateGeodesic,
  type GeodesicIntegratorInputs,
  type GeodesicIntegratorResult,
} from './numerical/geodesic-integrator.js';

// Geometrized units
// Convert a scalar between SI and geometrized units (G = c = 1). The
// dimension exponents determine the conversion factor G^M·c^(T−2M).
export {
  toGeometrized,
  fromGeometrized,
  geometrizedFactor,
  NonGeometrizableDimensionError,
} from './numerical/geometrized.js';

// Dimensional primitives and equation validators
// Validate tensor traces, Friedmann equations and renormalization-group expressions.
export type {
  TracableTensorNode,
  TensorTraceNode,
  TensorTraceValidationResult,
  TensorTraceOptions,
} from './dimensional/tensor-trace.js';
export { validateTensorTrace } from './dimensional/tensor-trace.js';

export type {
  FriedmannVariant,
  FriedmannEquationNode,
  FriedmannEquationValidationResult,
} from './dimensional/friedmann-equation.js';
export { validateFriedmannEquation } from './dimensional/friedmann-equation.js';

export type {
  RGCouplingNode,
  BetaFunctionNode,
  BetaFunctionValidationResult,
} from './dimensional/rg-flow.js';
export { rgCoupling, validateRGCoupling, validateBetaFunction } from './dimensional/rg-flow.js';

export type {
  ArrowOfTime,
  GaugeFieldNode,
  TimeSymmetryPredicateNode,
  TimeSymmetryPredicateValidationResult,
} from './dimensional/gauge-field.js';
export { validateGaugeField, validateTimeSymmetryPredicate } from './dimensional/gauge-field.js';

export type {
  ScalarFieldNode,
  KleinGordonEquationNode,
  KleinGordonEquationValidationResult,
} from './dimensional/klein-gordon-equation.js';
export { validateKleinGordonEquation } from './dimensional/klein-gordon-equation.js';

// Dimensional analysis of expression trees
// Propagate SI dimensions through bridge equations. See src/dimensional/README.md.
export type { Dimension } from './dimensional/types.js';
/** The one unit reader: parse a unit, convert a value exactly, and the typed errors it throws. */
export {
  AmbiguousUnitError,
  convertValue,
  parseUnit,
  UnitError,
  UnitRefusedError,
  UnknownUnitError,
} from './dimensional/units.js';
/** A parsed unit, a converted value, and how a temperature is read. */
export type { AffineTemperature, ConvertedValue, ParsedUnit, TemperatureReading } from './dimensional/units.js';
export {
  DIMENSIONLESS,
  LENGTH,
  AREA,
  TIME,
  FREQUENCY,
  MASS,
  VELOCITY,
  ACCELERATION,
  FORCE,
  ENERGY,
  POWER,
  ACTION,
  TEMPERATURE,
  ENTROPY,
  CHARGE,
} from './dimensional/types.js';
export {
  multiply,
  divide,
  power,
  add,
  subtract,
  equals,
  format,
  DimensionMismatchError,
} from './dimensional/algebra.js';
export type { ExprNode, TranscendentalFn, ValidationResult, Violation } from './dimensional/validator.js';
export { validate, validateEquation, validateInverseMetricPair } from './dimensional/validator.js';
export { inferDimensionForBridge } from './dimensional/bridge-check.js';

// Numerical Einstein-equation residual
// `evaluateEinsteinEquationResidual` computes the scale-normalized max residual
// |G_μν + Λ g_μν − κ T_μν| / |g_μν| at a coordinate point. Accepts metric
// closures + stress-energy closure; returns a dimensionless relative residual.
// For Schwarzschild vacuum (T=0, Λ=0) the residual is the FD truncation floor
// (~1e-10 relative at 4th-order stencil accuracy).
export {
  evaluateEinsteinEquationResidual,
} from './numerical/einstein-equation.js';
export type {
  EinsteinEquationResidualInput,
  MetricClosure,
  Vec4,
} from './numerical/einstein-equation.js';

// Einstein field equation and structural validation
// Represents G_μν + Λ g_μν = (8πG/c⁴) T_μν as a structurally-validated AST node.
// Validator checks: free-index agreement, per-component dim equality [L⁻²],
// and symmetry agreement (Decision #3 + #11).
export { validateEinsteinFieldEquation } from './dimensional/einstein-equation.js';
export type {
  EinsteinFieldEquationNode,
  EinsteinFieldEquationValidationResult,
} from './dimensional/einstein-equation.js';

// Kretschmann scalar expression and validation
// K = R_{ρσμν} R^{ρσμν} is the canonical curvature invariant; scalar (rank-0),
// dim [L⁻⁴]. Diverges at genuine singularities; finite at coordinate ones.
export type {
  KretschmannScalarNode,
  KretschmannScalarValidationResult,
} from './dimensional/curvature-invariants.js';
export { validateKretschmannScalar } from './dimensional/curvature-invariants.js';

// Kretschmann scalar contraction
// Raise the indices successively before contracting with the lowered Riemann tensor.
export { computeKretschmann } from './numerical/kretschmann.js';

// Numerical-contraction backend
// Import `MathTSEngine` from `universal-physics-tensor/numerical/mathts-engine`.
// The MathTS packages are required dependencies. See docs/archive/planning/v0.3.5-Design.md
// and docs/archive/planning/v0.4.0-Implementation-Plan.md for the numerical contract.
/** Numerical evaluation, the covariant eikonal integrator, the GL4 geodesic integrator, and the perihelion finder. */
export {
  evaluateNumerical,
  evaluateNumericalRaw,
  evaluateMetricInverse,
  getActiveEngine,
  setActiveEngine,
  NumericalBackendError,
  // v0.4.0 additions to the numerical surface
  DuplicateCoordinateWarning,
  EngineCapabilityError,
  hasAutogradSupport,
  evaluateCovariantEikonalNumerical,
  // v0.5.0 GL4 symplectic integrator
  integrateGeodesicGL4,
  // v0.5.0 perihelion finder (Task 4)
  findPerihelion,
} from './numerical/index.js';
/** Types for numerical evaluation, gradients, the GL4 integrator, the perihelion finder, and the covariant eikonal. */
export type {
  NumericalResult,
  NumericalRawResult,
  EvaluateOptions,
  NumericalInputs,
  TensorEngine,
  EngineTensor,
  EinsumSpec,
  NestedArray,
  GridField,
  // v0.4.0 type additions
  ForwardGradResult,
  ReverseGradResult,
  // v0.5.0 GL4 type additions
  GL4State,
  GL4Snapshot,
  GL4Options,
  // v0.5.0 perihelion-finder type additions (Task 4)
  PerihelionResult,
  FindPerihelionOptions,
  CovariantEikonalInputs,
  CovariantEikonalResult,
} from './numerical/index.js';

// ---------------------------------------------------------------------------
// Composition graph and edge composition
// Use `composeEdges` to chain relations. Use `compose` to populate a tensor
// from cells. See docs/archive/planning/v0.8.0-Design.md for the graph contract.
// ---------------------------------------------------------------------------
export {
  composeEdges,
  consistencyRatio,
  evaluateEdge,
  minConfidence,
  regimesDiffer,
  QUANTITY_IDENTIFICATIONS,
  CompositionDimensionError,
  CompositionJunctionError,
  DomainViolationError,
  // Calibration edges (pre-registered CT-1/CT-1b/CT-2/CT-3 targets)
  M_SUN_KG,
} from './composition/index.js';
export type {
  BridgeEdge,
  ComposeOptions,
  EdgeConfidence,
  Quantity,
  QuantityIdentification,
  RegimeAttributes,
  ValidityDomain,
} from './composition/index.js';
/** A validity domain built from one condition text: the predicate, the description and the refusal all read it. */
export { validityDomain } from './composition/index.js';
/** A failed validity condition and the inputs it read, as `DomainViolationError.violations` lists them. */
export type { DomainInput, DomainViolation } from './composition/index.js';

// Bridge membership and the negative catalog
export { adjudicateBridgeEntry, adjudicateCatalog } from './bridges/membership.js';
export { REJECTED_BRIDGE_ADJUDICATIONS, REJECTED_BRIDGE_IDS } from './bridges/rejected.js';
export type { BridgeVerdict, CatalogAdjudicationReport } from './bridges/membership.js';
export type { RejectedBridgeAdjudication } from './bridges/rejected.js';

// v0.8.0 — GW170817 → BE-36 real-data confrontation (G-3)

// v0.28+ — Mercury perihelion → BE-52 real-data confrontation (established bridge)

// Enumerating compositions and propagating uncertainty
export {
  enumerateCompositions,
  REGISTERED_COMPOSITION_IDS,
  propagateUncertainty,
} from './composition/index.js';
export type {
  CompositionCandidate,
  EnumerationReport,
  UncertaintyResult,
} from './composition/index.js';

// Structural identifiability
// Classify a quantity as underdetermined, exactly determined or overdetermined
// from a set of known inputs in the composition graph.
/** The forward closure, the per-target classifier, the sweep, and the log-space rank over the monomial edges. */
export {
  classifyIdentifiability,
  classifyAll,
  forwardClosure,
  identifiabilityByRank,
} from './composition/index.js';
/** The classifier's verdict, result and option types, and the rank instrument's report. */
export type {
  IdentifiabilityVerdict,
  IdentifiabilityResult,
  IdentifiabilityOptions,
  RankIdentifiability,
} from './composition/index.js';

// Retrodiction
// Hide a known value and compare predictions obtained through the remaining routes.
export { retrodict, retrodictNode } from './composition/index.js';
/** The retrodiction harness's result, prediction, refusal, report and option types. */
export type {
  RetrodictionOutcome,
  RetrodictionPrediction,
  RecoveryStep,
  RetrodictionResult,
  RetrodictionRefusal,
  RetrodictionReport,
  RetrodictionOptions,
} from './composition/index.js';

// Explaining a quantity
// Combine identifiability, retrodiction and Buckingham π analysis.
export { explainQuantity } from './composition/index.js';
export type {
  DerivationExplanation,
  ExplainOptions,
  QuantityExplanation,
} from './composition/index.js';

// Symbolic bridge composition
// Compose the symbolic `ExprNode` representations at a shared observable
// to obtain a dimensionally validated expression for numerical evaluation.
export { composeSymbolic, SymbolicCompositionError, SymbolicEvalError } from './composition/index.js';
export type { Observable, ComposeSymbolicOptions } from './composition/index.js';

// Physics maps in Mermaid and Graphviz DOT
// Render quantities as nodes and equations as junctions. Group connected
// equations into clusters.
export { buildVizModel, edgeToJunction } from './composition/index.js';
export type {
  VizStatus,
  VizJunction,
  VizCluster,
  VizOptions,
  VizModel,
  VizFilterStats,
} from './composition/index.js';
// SVG rendering
// Render the graph with the optional `@viz-js/viz` peer. Constructing the
// graph itself does not require the renderer.
export { renderDotToSvg, SvgRendererUnavailableError } from './composition/index.js';

// Adding a user equation to a map
// Parse `TARGET = EXPR` and connect the equation to the quantities it uses.
export {
  parseUserEquation,
  suggestQuantities,
  suggestByDimension,
  equationLanding,
  analyzeUserEquation,
  UserEquationError,
} from './composition/index.js';
/** The catalog or parameter name a spelling means. One owner for a target and an input. */
export { resolveQuantityName } from './composition/index.js';
export type { UserEquation, EquationLanding, EquationAnalysis, EquationHint } from './composition/index.js';

// Parsing expressions and inferring one unknown dimension
export { parsePhysics } from './numerical/formula-registry.js';
export { FormulaDimensionError } from './numerical/formula-dimension.js';
export type { ParsedPhysics } from './numerical/formula-dimension.js';
export { inferUnknownDimension, substituteSymbolDim } from './dimensional/dimension-inference.js';
// Reviewing quantities with matching dimensions
// A shared dimension alone cannot establish that two names denote the same observable.
export { dimensionAdjacency } from './composition/index.js';
export type { DimensionAdjacency } from './composition/index.js';


// Buckingham π groups
// Dimensional analysis constrains the form of a relation. Its dimensionless
// prefactor requires independent information.
export {
  buckinghamPi,
  dimensionallyDetermines,
  RationalizationError,
} from './dimensional/buckingham.js';
export type {
  DimensionalVariable,
  PiGroup,
  BuckinghamVerdict,
  BuckinghamResult,
  DimensionalDeterminationResult,
} from './dimensional/buckingham.js';

// Source-name collisions and alias dispositions
export {
  CompositionAliasError,
  SOURCE_ALIAS_DISPOSITIONS,
} from './composition/compose-surface.js';
export type {
  AliasDisposition,
  DispositionRequired,
} from './composition/compose-surface.js';

// Klein–Gordon dispersion for plane waves
export {
  evaluateKGDispersionResidual,
  verifyKleinGordonPlaneWave,
} from './numerical/klein-gordon.js';
export type {
  KGDispersionResidualInput,
  KGPlaneWaveVerifyInput,
  KGPlaneWaveVerifyResult,
} from './numerical/klein-gordon.js';

// v0.11 — BE-23 Planckian-dissipation data confrontation (2nd real-data check)

// Catalog graph
// Each edge represents a relation drawn from the bridge catalog.
export { CATALOG_GRAPH } from './composition/index.js';

// Canonical graph
// Use the canonical graph to run the analysis on textbook equations alone.
// See `composition/canonical-graph` for the projection into edges.
export {
  CANONICAL_GRAPH,
  canonicalToEdges,
  CANONICAL_CONSTANTS,
} from './composition/index.js';

// ── Canonical-equation registry (the L-layer ground truth) ──────────────────
// Textbook physics equations bridges are validated against. Multi-fidelity
// (L0 dimensional / L1 scalar-AST / L2 field-equation) with epistemic-honesty
// and provenance fields. See docs/planning/Canonical-Equation-Registry-A-*.
export {
  CANONICAL_EQUATIONS,
  CANONICAL_BY_ID,
  canonicalById,
  canonicalByDomain,
  partneredBridgeIds,
  bridgesWithoutCanonicalPartner,
} from './canonical/registry.js';
export {
  canonicalToLaw,
  seedCanonicalLaws,
  CANONICAL_TENSOR_CONFIG,
} from './canonical/seed-l-layer.js';
export type {
  CanonicalEquation,
  CanonicalDomain,
  EpistemicStatus,
  CanonicalForms,
  FieldEquationNode,
} from './canonical/canonical-equation.js';
// Comparing bridge equations with canonical equations
// `normalForm` is the structural hash up to dimensionless factors;
// `classifyLinkage`/`scanLinkages` recover/contain bridges against canonicals
// with the F4 circularity guard (`restates-canonical` vs genuine `recovers`).
export { normalForm, structurallyEqual } from './canonical/normal-form.js';
export { classifyLinkage, scanLinkages } from './canonical/linkage.js';
export type { LinkageResult, RecoveryOutcome } from './canonical/linkage.js';

// Adjudication of proposed quantity identifications
// Match candidates against recorded human verdicts so a reviewed identification
// can be recognized when it recurs.
export {
  candidateId,
  ADJUDICATIONS,
  adjudicationFor,
  annotateAdjudications,
} from './composition/adjudication.js';
export type { AnnotatedCandidate } from './composition/adjudication.js';
/** The adjudication ledger's verdict and record types, exported from their owner, the catalog file's types. */
export type { AdjudicationVerdict, CatalogAdjudication } from './bridges/catalog-types.js';

// Consequence propagation
// Annotate a candidate as entailed, novel in consequence or inconclusive.
// The annotation leaves the catalog, graph and ranking unchanged.
export { annotateConsequences, classifyProposal } from './composition/consequence.js';
export type {
  ConsequenceAnnotatedCandidate,
  ConsequenceSignal,
  ConsequenceEvidence,
} from './composition/consequence.js';

// Epistemic grounding
// Inspect which falsifiers ran, which abstained and which premises lack evidence.
// The ledger annotates the candidate without changing its verdict.
export { describeGrounding } from './composition/grounding.js';
export type { CandidateGrounding } from './composition/grounding.js';

// Evaluating candidate identifications
// Use `rankDiscoveries` to obtain the `VettedCandidate` records that
// `annotateAdjudications` accepts.
export { rankDiscoveries } from './composition/discovery.js';
export type { VettedCandidate } from './composition/discovery.js';
/** Records and operating points for downstream discovery checks. */
export type { CandidateSubstitution, SubstitutionScenario } from './composition/candidate-substitution.js';

// Comparing predictions and observations
// A typed observation and its prediction yield a `ConfrontationOutcome`.
// Check `kind` before reading a residual or interpreting a bound.
export {
  residualInSigma,
  combineInQuadrature,
  consistencyComparison,
} from './bridges/observations/types.js';
export type {
  ConsistencyComparison,
  ObservationProvenance,
  SigmaComponent,
  ObservationKind,
  ConfrontationOutcome,
  ConfrontationDataHandling,
  ConfrontationPreprocessing,
  ConfrontationIndependence,
  SourceRef,
  SourceRefs,
} from './bridges/observations/types.js';

// BE-53 one-loop coefficient
// The confrontation requires both the measurement table and the running procedure.
export { oneLoopCoefficientStatement } from './bridges/coefficient-statement.js';
export type { OneLoopCoefficientStatement, OneLoopCoefficientSign } from './bridges/coefficient-statement.js';

// Confrontation registry
// Look up the comparisons in `data/bridge-catalog.json` that supply `upt confront`.
export {
  CONFRONTATIONS,
  listConfrontations,
  runConfrontation,
  // Rigor hierarchy of the evidence spine (2026-07-05) — stringent/moderate/loose.
  CONFRONTATION_RIGOR,
  confrontationRigor,
  rigorDistribution,
} from './bridges/confrontations.js';
export type { ConfrontationEntry, RigorTier } from './bridges/confrontations.js';

// Sensitivity to measured inputs
// Estimate log sensitivities by central differences to find which input most
// strongly affects a predicted value.
export { decidingMeasurement } from './bridges/sensitivity.js';
export type { Elasticity } from './bridges/sensitivity.js';

// The PUBLIC atlas surface as a namespace (Atlas API review, Tier 1). The full
// @internal surface stays on the universal-physics-tensor/atlas subpath.
export * as atlas from './atlas/public.js';

// ---------------------------------------------------------------------------
// Closure under type references (tests/api/root-public-closure.test.ts).
// Every type a root export names is itself importable from the root or from
// a package.json subpath; the names below were reachable only through the
// public declarations that mention them.
// ---------------------------------------------------------------------------
/** The base class of every error this package throws. */
export type { UPTError } from './dimensional/errors.js';
/** Which constants a natural-unit evaluation sets to one. */
export type { UnitMode } from './dimensional/natural-units.js';
/** The tensor and curvature node family of the dimensional AST. */
export type {
  Variance,
  Role,
  TensorIndex,
  UpperIndex,
  CovariantIndex,
  TensorSymbolNode,
  TensorProductNode,
  MetricTensorNode,
  KroneckerDeltaNode,
  TensorPartialDerivativeNode,
  RiemannTensorNode,
  WeylTensorNode,
  KillingVectorNode,
  ConservedChargeNode,
  StressEnergyTensorNode,
  CosmologicalConstantNode,
} from './dimensional/ast-types.js';
/** The generic shape the curvature node types instantiate, and its kind union (referenced by the exported node types). */
export type { CurvatureCompositeNode, CurvatureKind } from './dimensional/curvature-composite.js';
/** The kind of a flux rule. */
export type { FluxRuleKind } from './core/flux-rules.js';
/** The per-axis value tables of the core axis registry. */
export type { ScaleAxes, ForceAxes, SymmetryAxes, InformationAxes } from './core/axes-registry.js';
/** The convenience form a regime registration accepts for an axis. */
export type { AxisConvenience } from './core/regime-registry.js';
/** The named inputs of the four bridge differentiation specs. */
export type { ShapiroInput, PerihelionInput, HawkingInput, DecoherenceInput } from './diff/bridge-specs.js';
/** The contraction and free-axis records an einsum plan is made of. */
export type { EinsumContraction, EinsumFreeAxis } from './numerical/tensor-engine.js';
/** The callbacks a Killing-equation check takes: the vector field, the metric and the connection. */
export type { KillingFn, KillingMetricFn, ChristoffelAtFn } from './numerical/killing.js';
/** A relation's input contract and the sign and unit conventions it states. */
export type { RelationContract, Conventions } from './relations/types.js';
/** The classification axes of the composition registry. */
export type {
  ScaleAxis,
  ForceAxis,
  InformationAxis,
  SymmetryAxis,
  TopologyAxis,
  StatisticsAxis,
} from './composition/axes.js';
/** Options of the chain enumerator. */
export type { EnumerationOptions } from './composition/enumerate.js';
/** Options of the uncertainty propagation. */
export type { UncertaintyOptions } from './composition/uncertainty.js';
/** Options of a user-equation analysis and the short form of a binding. */
export type { AnalyzeUserEquationOptions, ShortBinding } from './composition/user-equation.js';
/** A constant as the canonical graph declares it. */
export type { ConstantDef } from './composition/canonical-graph.js';
/** An identity consequence the surfacer proposes; never written to the catalog. */
export type { ProposedBridge } from './composition/proposed-bridges.js';
/** Options of the discovery funnel. */
export type { DiscoveryOptions } from './composition/discovery.js';
/** A representative value of a quantity with its source. */
export type { RepresentativeValue } from './composition/representative-values.js';
/** A canonical prefactor, scalar or per dimensionless group, with its source. */
export type { SourcedPrefactor, SourcedGroupPrefactor } from './canonical/canonical-equation.js';
