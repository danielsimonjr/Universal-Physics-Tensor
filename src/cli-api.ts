/**
 * CLI-facing barrel — the single stable entrypoint `bin/upt.mjs` imports.
 *
 * The CLI needs a handful of `@internal` analysis/composition/canonical
 * functions that are deliberately NOT on the public surface (so they are not in
 * the root `index.ts`). Previously `bin/upt.mjs` reached into ~10 deep `dist/`
 * module paths to get them, coupling the CLI to the internal file layout — any
 * module move silently broke the CLI. This barrel re-exports everything the CLI
 * uses from one place, so layout changes touch only this file and `bin/upt.mjs`
 * imports a single `dist/cli-api.js`.
 *
 * @internal — a CLI-support barrel; NOT re-exported from the root index, so it
 * stays off the consumer-facing public surface.
 *
 * @module cli-api
 */

// Domain names register when this barrel loads. The command reads the list.
import './relations/domain-regimes.js';

/** Public-API symbols (already on the root surface), plus `equals` as `dimensionsEqual`. */
export {
  explainQuantity,
  CATALOG_GRAPH,
  CANONICAL_GRAPH,
  M_SUN_KG,
  composeSymbolic,
  format,
  equals as dimensionsEqual,
  buildVizModel,
  renderDotToSvg,
  equationLanding,
  analyzeUserEquation,
  suggestQuantities,
  buckinghamPi,
  dimensionallyDetermines,
} from './index.js';
/** Numeric composition of two graph edges. The grade is the lower of the two, and a chain stays provisional. */
export { composeEdges } from './index.js';
// Landing-report summariser (persona W3) — internal, not on the public barrel.
export { formatConnectedSummary } from './composition/user-equation.js';

// Internal analysis surface (bridge-analysis.ts).
export {
  bridgePriority,
  attemptDerivation,
  dimensionalFreedom,
  linkageMap,
  proposeLinkCandidates,
  proposeOrphanConnectors,
} from './composition/bridge-analysis.js';
/** Fold registered identification names when looking up discovery proposals. */
export { quantityCanonicalizer } from './composition/quantity-clusters.js';

// Other internal modules the CLI drives.
export {
  getFormulaParser,
  getFormulaParserKind,
  getFormulaDimensionChecker,
} from './numerical/formula-registry.js';
export { parseDimensionSpec } from './dimensional/dimension-spec.js';
export { predictMissingBridges } from './composition/bridge-prediction.js';
export { catalogFrontierAccount, formatFrontierAccount } from './composition/frontier-account.js';
export { rankDiscoveries, ANCHOR_DEFAULT } from './composition/discovery.js';
/** List source-derived relations whose equality holds only in a stated scope. */
export { scopedRelations } from './composition/scoped-relations.js';
/** Apply the discovery funnel's vetting rules to one proposed quantity pair. */
export { vetLinkCandidate } from './composition/discovery.js';
/** The one magnitude-evidence predicate behind the two promising tiers, and the selector of both tiers. */
export { hasMagnitudeEvidence, isPromisingTier } from './composition/discovery.js';
export { BRIDGE_EQUATIONS } from './bridges/index.js';
export { auditCoverage } from './composition/audit-coverage.js';
export {
  CONFRONTATIONS,
  listConfrontations,
  runConfrontation,
  confrontationRigor,
  rigorDistribution,
} from './bridges/confrontations.js';
/** Ask for a caller-table confrontation. The catalog status does not change. */
export { requestCallerTableConfrontation } from './bridges/caller-table.js';
/** The catalog row, the id parser (and its non-throwing form), and the relation a numeric id evaluates. */
export { catalogEntry, catalogIdNumber, parseBridgeId, primaryRelation } from './bridges/catalog-load.js';
/** The graph key of a catalog number (`be-<n>`): the one place that spelling is written. */
export { catalogEdgeKey } from './bridges/catalog-load.js';
/** `_` written as `-`: the one fold every spelling comparison uses. */
export { foldName, quantityRecord } from './dimensional/quantity-registry.js';
/** The two composition demonstrations the CLI prints. */
export { demonstrationEdges } from './composition/catalog-graph.js';
export type { ConfrontationEntry, RigorTier } from './bridges/confrontations.js';
/** A bridge evaluator rejected an input outside its model domain. */
export { DomainViolationError } from './bridges/evaluation-errors.js';
export { consistencyComparison } from './bridges/observations/types.js';
export type { ConfrontationOutcome } from './bridges/observations/types.js';
export { decidingMeasurement } from './bridges/sensitivity.js';
// Bridge-evaluator dispatch (`upt evaluate`) + axis-discrimination audit (`upt axes`).
export { BRIDGE_EVALUATORS, evaluateBridge } from './bridges/evaluators.js';
/**
 * The input-contract errors: an absent, unknown, non-number, non-finite or twice-given input.
 * `upt evaluate` reports each as a bad value (exit 1), never a usage error (exit 2), prefixed `upt evaluate:`.
 */
export {
  DuplicateInputError,
  InputTypeError,
  isInputContractError,
  MissingInputError,
  NonFiniteInputError,
  UnknownInputError,
} from './bridges/evaluation-errors.js';
export type { EvaluatorSpec, EvaluatorParameter } from './bridges/evaluators.js';
export { resolveEvaluatorInputs } from './bridges/evaluator-inputs.js';
export { APPLIED_CASES, runAppliedCase } from './cases/index.js';
/** The input contract of each applied case, which `upt evaluate` reads for a case. */
export { CASE_CONTRACTS } from './cases/index.js';
/** The one lookup of the slot that a key binds in an input contract. */
export { slotForSpelling } from './bridges/input-contract.js';
export type { AppliedCase, CaseCheck, CaseResult } from './cases/index.js';
/** Choose the unit spelling for the evaluator's quantity convention. */
export { quantityConventionUnit } from './dimensional/unit-convention.js';
/** Convert and read quantities, report unit errors, and enumerate the unit table. */
export { convertValue, readQuantityLiteral, UnitError, unitRows } from './dimensional/units.js';
/** The unit spellings and syntax listed by the units help topic. */
export { unitHelpText } from './dimensional/units.js';
/** The axis-discrimination audit and the level (0.05) at which an axis's evidence is earned. */
export { auditAxisDiscrimination, AUDIT_ALPHA } from './composition/axis-audit.js';
export type { AxisDiscrimination } from './composition/axis-audit.js';
export { AXES } from './composition/axes.js';
export type { AxisSpec } from './composition/axes.js';
export { simplifyObservable, isSimplifierAvailable } from './composition/expr-simplify.js';
export {
  CANONICAL_EQUATIONS,
  bridgesWithoutCanonicalPartner,
} from './canonical/registry.js';
export { scanLinkages } from './canonical/linkage.js';
export { deriveProposedBridges } from './composition/proposed-bridges.js';
export { describeDerivedClaim } from './composition/consequence.js';
// `upt map --relation= --evidence=` overlay filtering (S2.4). Internal: the
// published surface is pinned by tests/api/public-surface.test.ts.
// Relation filtering and the legend stay in graph-viz. Catalog evidence
// derivation lives in cli/map-evidence.ts, which is what calls it.
export { filterEdges, formatFilterLegend } from './composition/graph-viz.js';
export { deriveEdgeEvidence } from './cli/map-evidence.js';
/**
 * `upt map --communities | --cycles | --rank-hubs`: layout communities (Louvain, heuristic; never
 * physics), derivation cycles, and betweenness hub ranking on demand. Internal.
 */
export { communitiesOf, derivationCycles, rankHubs } from './composition/graph-structure.js';
/** The community report, one derivation cycle, and one hub rank, as `upt map` prints them. */
export type { CommunityReport, DerivationCycle, HubRank } from './composition/graph-structure.js';

/**
 * Experimental Product B (expression / residual search). Not the identification
 * funnel (`rankDiscoveries`). CLI `upt probe` only.
 */
export {
  DEFAULT_SEARCH_BUDGET,
  scanFrontier,
  findFrontierGap,
  expressionSearchGaps,
  scanWithExpressionGaps,
  problemFromResidualGap,
  makeResidualGap,
  loadSearchProblemFromJson,
  resolveObservationsPath,
  parseExprJson,
  ProblemFileError,
  runProbeSearch,
  nodeWorkerArgv,
  formatProbeReport,
  loadStudyFromJson,
  loadStudyFile,
  runProbeStudy,
  formatProbeStudy,
  formatFrontierScan,
  formatFrontierGap,
  suggestDiscriminatingPoint,
  parseDesignBounds,
  runFalsification,
  rankPareto,
} from './composition/probe/index.js';

// Adjudication ledger (composition/adjudication.ts) — annotates discovery
// candidates with recorded human verdicts; never mutates the funnel.
export {
  annotateAdjudications,
  adjudicationFor,
  candidateId,
  ADJUDICATIONS,
} from './composition/adjudication.js';
export type { AnnotatedCandidate } from './composition/adjudication.js';
/** One record of the adjudication ledger, exported from its owner, the catalog file's types. */
export type { CatalogAdjudication } from './bridges/catalog-types.js';

// Consequence propagation (composition/consequence.ts) — annotates discovery
// candidates with the entailed/novel-consequence/inconclusive signal; never
// mutates the catalog/graph, never re-orders or re-scores.
export { annotateConsequences } from './composition/consequence.js';
export type {
  ConsequenceAnnotatedCandidate,
  ConsequenceSignal,
  ConsequenceEvidence,
} from './composition/consequence.js';

// Epistemic-grounding ledger (composition/grounding.ts) — a pure, derived view
// over each candidate's falsifier results: which gates passed vs abstained, plus
// the honest no-mechanism/no-data ceiling. Annotation-only; changes no verdict.
// Atlas Phase 1 convention comparison — `upt recover` uses it to flag a
// bridge↔canonical pair whose DECLARED sign/unit choices disagree. Advisory
// only: it changes no classification and no exit code.
export { checkConventions, unknownConventionKeys } from './atlas/conventions.js';
export type { ConventionKey } from './atlas/conventions.js';

export { describeGrounding, describeReadiness } from './composition/grounding.js';
export { REPRESENTATIVE_VALUES } from './composition/representative-values.js';
// User formula vs the canonical equation it restates (persona finding L2).
export {
  compareWithCanonical,
  compareUserEquation,
  describeComparison,
  describeComparisons,
  describeKnownRelation,
  matchingCatalogEdges,
} from './composition/canonical-compare.js';
/** The comparison row, the catalog-edge match, and the exponent-difference diagnosis of a form mismatch. */
export type { CanonicalComparison, CatalogEdgeMatch, ExponentDifference } from './composition/canonical-compare.js';
/** One line for an exponent difference (`yours/canonical ∝ mass^-1 (R² = 1): …`), for `upt derive` to print. */
export { describeExponentDifference } from './composition/canonical-compare.js';
/** One owner for "a constant times that one" (proposal 6): `upt derive` recovers its prefactor here. */
export {
  FIXED_POINT_EXPONENTS,
  constantRatio,
  fixedPoint,
  recoverMonomialPrefactor,
} from './canonical/fixed-points.js';
/** The fixed-point scheme, the ratio statistic and the recovery result types of `canonical/fixed-points.ts`. */
export type {
  ConstantRatio,
  ConstantRatioOptions,
  FixedPointScheme,
  PrefactorRecovery,
  PrefactorRecoveryScheme,
  RatioStatistic,
} from './canonical/fixed-points.js';
export { CONSTANTS, CONSTANT_PROVENANCE } from './dimensional/symbolic-constants.js';
/** The one decimal-literal rule (`2`, `1e3`; not `0x2`, `''`, `Infinity`): a symbol name that is a number. */
export { isDecimalLiteral } from './dimensional/ast-leaves.js';
/** The one scalar-leaf walk of an `ExprNode`: `op` arguments always, other arms as the caller opts in. */
export { forEachScalarLeaf } from './dimensional/ast-leaves.js';
export type { CandidateGrounding, CandidateReadiness } from './composition/grounding.js';

// Atlas Phase 2 CLI surface (`upt regime`, `upt path`). Regime admission and
// route bounds are `@internal`; the CLI is their only consumer today.
export { OSCILLATOR_FAMILY } from './atlas/oscillators/index.js';
export { ATLAS_FAMILIES } from './atlas/families.js';
/** The atlas JSON and the CLI envelopes carry these declarative fields of a norm transport. */
export { normTransportFields } from './atlas/serialize.js';
export { deriveEvidence, deriveCompositeEvidence, NO_PASSING_WITNESSES, provedWithUnresolvedCounterexample } from './atlas/derive-evidence.js';
export { summarizeEvidence, ALL_EVIDENCE_TAGS } from './atlas/coverage.js';
export { runWitnessRegistry } from './atlas/witness-artifact.js';
export { WITNESS_REGISTRY } from './atlas/witness-specs.js';
export { runNumericWitness } from './atlas/witness-numeric.js';
export {
  OBSERVABLE_CARRIAGES,
  OBSERVABLE_TRANSLATIONS,
  carriageOf,
  runTranslationCheck,
  translationsOf,
} from './atlas/translation-registry.js';
export type { ObservableCarriage, ObservableTranslation, PointCheck } from './atlas/translation.js';
export type { AtlasFamily } from './atlas/family.js';
export { collidingRegimeGroups, regimeHolds, regimeOverlap, uncoveredRegions } from './atlas/regime.js';
export { domainRegimeRegistrations } from './relations/regime-registration.js';
export type { RegimeCheck, RegimeOverlap, RegionSample } from './atlas/regime.js';
export { familyChangeBlocksHorizon, findPath, findAtlasPath, enumerateAtlasRoutes, boundPath, horizonOnRoute, routeEntryModels } from './atlas/path-bound.js';
/** Every bridge of every registered family, for the `upt map` views. */
export { allAtlasBridges } from './atlas/path-bound.js';
export { composeRelation } from './atlas/composition-table.js';
export type { PathBoundResult, PathBoundClaim, PathNoClaim, AppliedTransport } from './atlas/path-bound.js';
export type { AtlasBridge, RegimeInequality, Witness } from './atlas/types.js';
export { MissingLipschitzError } from './atlas/types.js';
export type { AtlasModel, ModelId } from './atlas/model.js';

/**
 * Catalog formal reference for `upt atlas`.
 *
 * @internal
 */
export { catalogFormalRef } from './atlas/catalog-formal-ref.js';

/**
 * Composition recovery scan for `upt recover`.
 *
 * @internal
 */
export { scanCompositionRecovery } from './composition/composition-recovery.js';

/**
 * Exact metrics and geodesic integrators for `upt metric`.
 *
 * @internal
 */
export {
  curvatureReport,
  kerrEquatorialCircular,
  kerrGeodesic,
  kerrTurningPointOrbit,
  MetricMassError,
  MetricValueError,
  schwarzschildCircularOrbit,
  type MetricId,
} from './numerical/spacetime-metrics.js';
/** One split of a `name=value` token; a null is the command's own usage or value error. */
export { splitAssignment } from './core/assignment.js';

/**
 * Binding readers for `upt eval`, `upt evaluate`, `upt regime`, and `upt path`.
 *
 * @internal
 */
export { readBinding, bindingInUnit, readNamedBinding, BindingNumberError, TemperatureBindingError } from './numerical/binding-value.js';
/** GUM propagation through a closed-form evaluator, and the correlation-matrix check, for `upt evaluate --sigma/--corr`. */
export { propagateEvaluatorUncertainty, correlationIsPositiveSemidefinite } from './numerical/evaluator-uncertainty.js';
/** One propagated output, and one input's share of it. */
export type { PropagatedOutput, UncertaintyContribution } from './numerical/evaluator-uncertainty.js';
/** A stated constant checked against the registry; a disagreement is its own error. */
export { constantAgreement, ConstantDisagreementError } from './dimensional/symbolic-constants.js';
/** Thrown when a formula string does not parse or names an unbound symbol. */
export { FormulaError, FormulaValueError } from './numerical/formula-contract.js';
/** The quantity names a target is bound under, the near names of a miss, and the synonym fold. */
export { aliasesForTarget, nearQuantityNames, shareSynonyms } from './composition/aliases.js';
/** Synonym agreement and expansion of a binding set. */
export { assertSynonymAgreement, expandSynonymValues, greekLetter } from './dimensional/formula-names.js';
/** A dimensionless group a canonical equation multiplies (sound-speed's gamma): an input, not a graph node. */
export { CANONICAL_GROUP_PREFACTORS } from './composition/canonical-prefactors.js';
/** The one number formatter of explain text. */
export { formatQuantity, formatExact } from './composition/explain.js';
/** A fraction printed as a percentage (fixed decimals, or significant digits for a statistic). */
export { formatPercent } from './core/format.js';
/** A monomial odd in both carrier charge and mobility with opposite signs. */
export { CarrierSignError } from './bridges/carrier-sign.js';
/** The constant values a natural-unit mode overrides. */
export { naturalConstantOverrides } from './dimensional/natural-units.js';
/** The constant-value mode a formula is evaluated in: SI, natural, or geometrized. */
export type { UnitMode } from './dimensional/natural-units.js';
/** Kebab catalog names rewritten to one symbol each before a formula is parsed. */
export { escapeRegExp, rewriteCatalogHyphens } from './dimensional/hyphen-names.js';
/** The ledger id of an orphan-connector pair, when both names are slugs. */
export { candidateIdIfSlug } from './composition/adjudication.js';
/** The catalog or parameter name a spelling means. The commands call this, not a second table. */
export { resolveQuantityName } from './index.js';
/** The edge and the closed-form evaluator for an id. An evaluator with no edge is not unknown. */
export { evaluateResolved, resolveEvaluable } from './composition/evaluate-relation.js';
/** The SI unit of a dimension, in the form `parseUnit` reads back. The CLI's derived label reads it. */
export { siUnitOf } from './dimensional/algebra.js';
/** The required inputs of an evaluator that no relation source reads. They do not change the value. */
export { unusedInputKeys } from './bridges/evaluators.js';
/** The formula and output metadata used by a closed-form evaluator. */
export { evaluatorRelation } from './bridges/evaluators.js';
/** Two spellings of one quantity were given different numbers. The formula is not run. */
export { SynonymDisagreementError } from './dimensional/formula-names.js';
/** `upt retrieve`: the canonical corpus, the optional embedders (Ollama and ONNX), and the atlas-accepted hybrid search. */
export { canonicalRetrievalCorpus, EmbeddingUnavailable, ollamaEmbedder, retrieveHybrid } from './atlas/benchmark/hybrid-retrieval.js';
/** `upt retrieve`: the role of the models file (`models.yaml`) that names the Ollama model and host. The file is read when this is called. */
export { EMBED_ROLE, loadRole, ModelsFileError } from './core/models-file.js';
/** `upt retrieve`: the in-process ONNX embedder and the model fetch behind `--fetch-model`. */
export { fetchOnnxModel, onnxEmbedder } from './atlas/benchmark/onnx-embedder.js';

/**
 * Builtin dimension checker for `upt eval`.
 *
 * @internal
 */
export { builtinFormulaDimensionChecker, formulaHasBareE } from './numerical/formula-dimension.js';

/**
 * Query-formula parser for `upt retrieve --formula`.
 *
 * @internal
 */
export { parseDeclaredExpression } from './bridges/expr-parse.js';

/**
 * Missing-evaluator message for `upt evaluate`.
 *
 * @internal
 */
export { missingEvaluatorMessage } from './bridges/evaluators.js';

/** The caveats printed beside a relation's value: its own notice and the notes of the constants it names. */
export { relationNotices } from './bridges/notices.js';
/** The notes of the registered constants a formula names. */
export { constantNotes, constantRecord } from './dimensional/symbolic-constants.js';

/** Quantity-graph edge type for `upt map`. @internal */
export type { BridgeEdge } from './composition/edge.js';

/** Visual map types for `upt map`. @internal */
export type { VizJunction, VizModel } from './composition/graph-viz.js';

/** Relation vocabulary types for `upt map`. @internal */
export type { EvidenceTag, RelationType } from './atlas/types.js';

/** User-equation analysis type for `upt map`. @internal */
export type { EquationAnalysis } from './composition/user-equation.js';
