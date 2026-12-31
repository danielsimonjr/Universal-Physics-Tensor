[Universal Physics Tensor Reference](../../index.md) / bridges

# bridges

<!-- BEGIN GENERATED (api-docs-gen) -->

76 public exports in category **bridges**.

| Export | Kind | Description |
| --- | --- | --- |
| [`adjudicateBridgeEntry`](adjudicateBridgeEntry.md) | function | Apply the membership criterion to one catalog entry (tuple proxy + rejected-registry overlay). |
| [`adjudicateCatalog`](adjudicateCatalog.md) | function | Adjudicate every entry of a catalog under the membership criterion. |
| [`AdjudicationVerdict`](AdjudicationVerdict.md) | type | A recorded human verdict on an identification hypothesis `a ≟ b`. - `genuine`  — real physics AND a new link (nothing recorded qualifies yet |
| [`BRIDGE_EQUATIONS`](BRIDGE_EQUATIONS.md) | const | Catalog rows in id order. |
| [`BridgeEquationEntry`](BridgeEquationEntry.md) | interface | One bridge equation as the catalog records it. |
| [`BridgeEquationStatus`](BridgeEquationStatus.md) | type | Lifecycle status of a bridge equation in the catalog. |
| [`BridgeIssueFixable`](BridgeIssueFixable.md) | type | Whether a catalogued defect can be repaired, and at what cost. |
| [`BridgeIssueSeverity`](BridgeIssueSeverity.md) | type | How badly a catalogued defect undermines a bridge equation. |
| [`BridgeVerdict`](BridgeVerdict.md) | type | Adjudication verdict for a catalog entry. |
| [`CallerTableHit`](CallerTableHit.md) | interface | A comparison that uses a value outcome. |
| [`CallerTableRefusal`](CallerTableRefusal.md) | interface | Refusal: the named inputs are missing, and no residual was computed. |
| [`CallerTableRequest`](CallerTableRequest.md) | interface | What a caller may pass. Absent fields are missing inputs, not defaults. |
| [`CallerTableResult`](CallerTableResult.md) | type | A caller-table confrontation either refuses or reports a value outcome. |
| [`CarrierSignError`](CarrierSignError.md) | class | Thrown when a positive transport coefficient would come out negative because the carrier charge and the mobility have opposite signs. |
| [`CatalogAdjudication`](CatalogAdjudication.md) | interface | One record of the adjudication ledger in `data/bridge-catalog.json`. |
| [`CatalogAdjudicationReport`](CatalogAdjudicationReport.md) | interface | Whole-catalog adjudication report. |
| [`CatalogEntryStatus`](CatalogEntryStatus.md) | interface | Per-entry summary of the catalog ingestion attempt. |
| [`CatalogEvaluatorOutput`](CatalogEvaluatorOutput.md) | interface | A second number the same record returns beside its `value`. The expression reads evaluator parameter keys, the constants, and `value`. It is |
| [`CatalogIngestionError`](CatalogIngestionError.md) | class | Thrown by `ingestCatalog` when Rule 1 reports any errors. The caller can inspect `report` for per-entry diagnostics. |
| [`CatalogIngestionReport`](CatalogIngestionReport.md) | interface | Aggregate report returned by `scanCatalog` / `ingestCatalog`. The diagnostics surface Rule 1 results; `unsubmitted` lists entries that the a |
| [`catalogToCells`](catalogToCells.md) | function | Pure mapper from `BridgeEquationEntry` to `BridgeCell`. Filters out entries whose `bridges: [from, to]` collapses to an identical source/tar |
| [`combineInQuadrature`](combineInQuadrature.md) | function | Combined 1σ from named components (root-sum-square). |
| [`CONFRONTATION_RIGOR`](CONFRONTATION_RIGOR.md) | const | Author-recorded rigor, projected from the catalog. |
| [`ConfrontationDataHandling`](ConfrontationDataHandling.md) | interface | Data-handling fields every confrontation outcome carries. |
| [`ConfrontationEntry`](ConfrontationEntry.md) | interface | One registered confrontation. |
| [`ConfrontationIndependence`](ConfrontationIndependence.md) | type | Whether the prediction is independent of the measurement it is compared with. Separate from goodness of fit: a record can agree within 1σ an |
| [`ConfrontationOutcome`](ConfrontationOutcome.md) | type | Normalized confrontation result — discriminated on `kind`. Each arm carries only the fields it can honestly populate. |
| [`ConfrontationPreprocessing`](ConfrontationPreprocessing.md) | type | What was done to the source's number before it reached the comparison (averaging, selection, conversion, encoding of a stated agreement). `s |
| [`confrontationRigor`](confrontationRigor.md) | function | The rigor tier of a confronted catalog id (`loose` when none is recorded). |
| [`CONFRONTATIONS`](CONFRONTATIONS.md) | const | Catalog id → confrontation. One per id: the loader refuses a second. |
| [`consistencyComparison`](consistencyComparison.md) | function | The actual difference of a consistency outcome, computed from its own predicted and observed values, and the compatibility decision: against |
| [`ConsistencyComparison`](ConsistencyComparison-interface-2.md) | interface | A consistency outcome's actual difference, kept apart from its agreement bound. |
| [`ConstantInputError`](ConstantInputError.md) | class | A binding names π, a registered physical constant or a formula overlay (`G`, `k_B`, `m_p`, …). A constant is never an input: the value would |
| [`ContractAlternate`](ContractAlternate.md) | interface | A second key that converts into a slot's key by a factor. |
| [`decidingMeasurement`](decidingMeasurement.md) | function | Elasticity ranking for a value-kind confrontation that stores a prediction point. `[]` when the record is not value-kind, has no point, or i |
| [`DomainInput`](DomainInput.md) | interface | One input a violated condition reads: the key the caller gave it under, the name the relation reads it by, and its value. |
| [`DomainViolation`](DomainViolation.md) | interface | One violated condition of a validity domain. `condition` is the conjunct of the record's `holds` that failed, written with the caller's keys |
| [`DomainViolationError`](DomainViolationError.md) | class | Evaluation refused: the inputs fall outside the relation's validity domain. The error lists only the conditions that failed, each with the i |
| [`DuplicateInputError`](DuplicateInputError.md) | class | One input is given twice, under two of its spellings (its key, an alias, or an alternate). |
| [`Elasticity`](Elasticity.md) | interface | One input's elasticity. |
| [`EvaluationWant`](EvaluationWant.md) | type | What the caller wants back: the relation's value alone, or the value and every extra output. |
| [`EvaluatorParameter`](EvaluatorParameter.md) | interface | One named input of an evaluator. |
| [`EvaluatorSpec`](EvaluatorSpec.md) | interface | A callable bridge evaluator with its input contract. |
| [`GeometryRole`](GeometryRole.md) | type | How a length input is read: radius, diameter, separation, impact parameter, or semi-major axis. |
| [`ingestCatalog`](ingestCatalog.md) | function | Strict catalog ingestion: two-pass collect-then-commit per Decision #11. If Rule 1 reports any errors, throws `CatalogIngestionError(report) |
| [`ingestionReportToFluxReport`](ingestionReportToFluxReport.md) | function | Bridge-level FluxReport summary, derived from a `CatalogIngestionReport`. Used by consumers that want the flux-rule report shape rather than |
| [`inputContract`](inputContract.md) | function | A contract for `id` with `slots`, checked once here: every spelling and alternate binds exactly one slot. |
| [`InputContract`](InputContract-interface-2.md) | interface | The declared inputs of one id. |
| [`InputSlot`](InputSlot.md) | interface | One declared input: the key the evaluation reads, and every spelling that binds it. |
| [`InputTypeError`](InputTypeError.md) | class | A binding's value is not a number. A `TypeError`, as before it was typed. |
| [`KnownIssue`](KnownIssue.md) | interface | One recorded defect. |
| [`listConfrontations`](listConfrontations.md) | function | Every confrontation, in catalog order. |
| [`MeasuredCouplingRow`](MeasuredCouplingRow.md) | interface | One row of a caller-supplied measured table. |
| [`MissingInputError`](MissingInputError.md) | class | A required input is absent. It is not a physically bad value. |
| [`NonFiniteInputError`](NonFiniteInputError.md) | class | A binding's value is a number that is not finite (`NaN`, `Infinity`, `-Infinity`). It is refused before the domain, so a validity predicate  |
| [`ObservationKind`](ObservationKind.md) | type | How the observation constrains the prediction. |
| [`ObservationProvenance`](ObservationProvenance.md) | interface | Provenance every observation record must carry. |
| [`OneLoopCoefficientSign`](OneLoopCoefficientSign.md) | type | Sign of the one-loop coefficient. |
| [`oneLoopCoefficientStatement`](oneLoopCoefficientStatement.md) | function | State the sign of b₀ for the catalog row whose statement is the one-loop coefficient. At unit coupling, β = −b₀ / (16π²). |
| [`OneLoopCoefficientStatement`](OneLoopCoefficientStatement-interface-2.md) | interface | Whether b₀ is positive, zero, or negative for a stated color number and flavor number. Positive is asymptotic freedom in this one-loop trunc |
| [`ParameterAlternate`](ParameterAlternate.md) | interface | A second key that converts into the parameter's key. |
| [`REJECTED_BRIDGE_ADJUDICATIONS`](REJECTED_BRIDGE_ADJUDICATIONS.md) | const | The negative catalog, in ledger order. The 2026-06-11 adjudication (`docs/archive/architecture/v0.8.0-catalog-adjudication.md`) reinstated B |
| [`REJECTED_BRIDGE_IDS`](REJECTED_BRIDGE_IDS.md) | const | The rejected ids as a Set, for overlay lookups. |
| [`RejectedBridgeAdjudication`](RejectedBridgeAdjudication.md) | interface | A NOT-A-BRIDGE adjudication record. |
| [`requestCallerTableConfrontation`](requestCallerTableConfrontation.md) | function | Confront a caller-supplied table. Otherwise refuse. The refusal does not read or write the catalog. Several rows collapse to the row with th |
| [`residualInSigma`](residualInSigma.md) | function | \|predicted − observed\| in units of the observed 1σ. |
| [`rigorDistribution`](rigorDistribution.md) | function | Count of confrontations by rigor tier. |
| [`RigorTier`](RigorTier.md) | type | Rigor of a confrontation. |
| [`runConfrontation`](runConfrontation.md) | function | Run one confrontation, or `undefined` when the id has none. |
| [`RunningProcedure`](RunningProcedure.md) | interface | A caller-supplied running procedure. |
| [`RunningProcedureRecord`](RunningProcedureRecord.md) | interface | What a running procedure must state before it can be compared. |
| [`scanCatalog`](scanCatalog.md) | function | Best-effort catalog scan: builds candidates, runs Rule 1 per entry, returns a `CatalogIngestionReport`. Does NOT mutate any tensor and does  |
| [`SigmaComponent`](SigmaComponent.md) | interface | One named uncertainty component (e.g. statistical vs systematic). |
| [`SourceRef`](SourceRef.md) | type | Where in this repository the support for a recorded statement is written: a path from the repository root, and either a verbatim `quote` tha |
| [`SourceRefs`](SourceRefs.md) | type | One or more references; a statement is never sourced by nothing. |
| [`UnknownInputError`](UnknownInputError.md) | class | A binding names no declared input, alias or alternate of the id. |

<!-- END GENERATED -->
