<!-- repo-map:no-verification -->
<!-- GENERATED FILE -- do not edit by hand.
     Regenerate with `bun run tools:deps`. -->

# Unused Files and Exports Analysis

## Summary

- **Files with no in-repo importer**: 4
- **Dormant files**: 25
  - **Orphaned (reachable from nothing)**: 4
  - **Test-only (only a test reaches them)**: 21
- **Potentially unused exports**: 194
  - **Unreferenced anywhere**: 8
  - **Referenced in their own module**: 186
  - **Not classified**: 0

## Caveats

- A literal relative `import(...)` is a graph edge. A runtime call is a namespace use (`*`), so the exports of that file count as used. A type-position `import(...).Name` counts only `Name`, and `typeof import(...)` counts none. A dynamic import built from a variable or a template, and other runtime loads (e.g. `new Worker(path)`), are still invisible -- a file or export reached ONLY through one of those is reported as no-importer/unreferenced even though it may be live.
- `noImporterFiles` is NOT a deletion-candidate list. A file with zero in-repo importers is expected, not suspicious, for: a standalone script invoked directly (e.g. a smoketest run via `node script.mjs`, never `import`ed by anything), or a build/lint config file loaded by its own tool rather than by source code (e.g. `eslint.config.mjs`, read by eslint itself). Cross-check against package.json scripts / tool configs before treating any entry here as dead.
- Only NAMED exports are analysed (`FileNode.exports` carries named exports only) -- `export default` usage is not checked here.
- The split of exports into `referencedInModule` and `unreferencedAnywhere` is a TEXT-LEVEL heuristic. The analysis counts whole-identifier occurrences in the source of the defining file, minus the declaration site itself. The count is not an AST reference count. The analysis can over-count a name that also appears in a string literal or comment. When the source text cannot be read (no `RepoGraph.root_path`, or the file is missing), the export lands in `unclassifiedExports`. The analysis does not guess a bucket for it.
- `unreferencedAnywhereNotes`'s dynamic-import check (`_dynamic_import_referrers`) only sees `import(...)` calls with a LITERAL string specifier. A dynamic import built from a variable or template literal (e.g. `import(`./cmds/${name}.js`)`, a command-dispatcher pattern) is invisible to it -- 'found none' in a note means no LITERAL match was found, NOT that nothing imports the file.

## Dormant files: orphaned

Source files that no root and no test reaches. Verify each one before you delete it.

- `bin/upt.mjs`
- `test-example.js`
- `workbench/build.mjs`
- `workbench/explorer.ts`

## Dormant files: test-only

Source files that only a test reaches. They ship nothing, but a test uses them.

- `src/atlas/association.ts`
- `src/atlas/benchmark/loader.ts`
- `src/atlas/bridge-record.ts`
- `src/atlas/chain-pipeline.ts`
- `src/atlas/poster/associations.ts`
- `src/atlas/poster/derivations.ts`
- `src/atlas/poster/statements.ts`
- `src/bridges/tensor-index.ts`
- `src/cases/catalog-checks.ts`
- `src/composition/buckingham-filter.ts`
- `src/composition/chain-match.ts`
- `src/composition/chain-regime.ts`
- `src/composition/chain-result.ts`
- `src/composition/descriptor.ts`
- `src/composition/not-composable-seeds.ts`
- `src/dimensional/constants.ts`
- `src/numerical/christoffel-flat.ts`
- `src/numerical/painleve-gullstrand-metric.ts`
- `src/relations/category.ts`
- `src/relations/regime-vocabularies.ts`
- `workbench/fourjs.ts`

## Files with no in-repo importer

No file of this repository imports these files. Do not use the list as a deletion list.

- `bin/upt.mjs`
- `test-example.js`
- `workbench/build.mjs`
- `workbench/explorer.ts`

## Exports unreferenced anywhere

No other file imports these names, and their own module does not use them.

- `src/cases/catalog.ts`: `appliedCaseIds`
- `src/cli/command.ts`: `clearRegistryForTest`, `registerForTest`
- `src/cli/main.ts`: `reportInternalError`
- `src/composition/identifiability.ts`: `identifiabilityByRankWith`
- `src/composition/probe/study.ts`: `scoreStudyPredictions`
- `src/dimensional/mathts-unit-delegation.ts`: `_multiplyDim`, `_powerDim`

### Notes

- `src/cases/catalog.ts` `appliedCaseIds`: Checked for a dynamic import() call with a LITERAL string specifier resolving to 'src/cases/catalog.ts' across the whole repo and found none. This scan can only see import() calls with a literal string specifier -- a dynamic import built from a variable or template literal (e.g. import(`./cmds/${name}.js`)) is invisible to it, so 'found none' means no LITERAL match was found, NOT that nothing imports this. 'appliedCaseIds' may still be consumed via such a call. Also verify against consumption this scan cannot see at all (docs examples, published API surface, a runtime-built path/`new Worker(...)`) before deleting.
- `src/cli/command.ts` `clearRegistryForTest`: Checked for a dynamic import() call with a LITERAL string specifier resolving to 'src/cli/command.ts' across the whole repo and found none. This scan can only see import() calls with a literal string specifier -- a dynamic import built from a variable or template literal (e.g. import(`./cmds/${name}.js`)) is invisible to it, so 'found none' means no LITERAL match was found, NOT that nothing imports this. 'clearRegistryForTest' may still be consumed via such a call. Also verify against consumption this scan cannot see at all (docs examples, published API surface, a runtime-built path/`new Worker(...)`) before deleting.
- `src/cli/command.ts` `registerForTest`: Checked for a dynamic import() call with a LITERAL string specifier resolving to 'src/cli/command.ts' across the whole repo and found none. This scan can only see import() calls with a literal string specifier -- a dynamic import built from a variable or template literal (e.g. import(`./cmds/${name}.js`)) is invisible to it, so 'found none' means no LITERAL match was found, NOT that nothing imports this. 'registerForTest' may still be consumed via such a call. Also verify against consumption this scan cannot see at all (docs examples, published API surface, a runtime-built path/`new Worker(...)`) before deleting.
- `src/cli/main.ts` `reportInternalError`: Checked for a dynamic import() call with a LITERAL string specifier resolving to 'src/cli/main.ts' across the whole repo and found none. This scan can only see import() calls with a literal string specifier -- a dynamic import built from a variable or template literal (e.g. import(`./cmds/${name}.js`)) is invisible to it, so 'found none' means no LITERAL match was found, NOT that nothing imports this. 'reportInternalError' may still be consumed via such a call. Also verify against consumption this scan cannot see at all (docs examples, published API surface, a runtime-built path/`new Worker(...)`) before deleting.
- `src/composition/identifiability.ts` `identifiabilityByRankWith`: Checked for a dynamic import() call with a LITERAL string specifier resolving to 'src/composition/identifiability.ts' across the whole repo and found none. This scan can only see import() calls with a literal string specifier -- a dynamic import built from a variable or template literal (e.g. import(`./cmds/${name}.js`)) is invisible to it, so 'found none' means no LITERAL match was found, NOT that nothing imports this. 'identifiabilityByRankWith' may still be consumed via such a call. Also verify against consumption this scan cannot see at all (docs examples, published API surface, a runtime-built path/`new Worker(...)`) before deleting.
- `src/composition/probe/study.ts` `scoreStudyPredictions`: Checked for a dynamic import() call with a LITERAL string specifier resolving to 'src/composition/probe/study.ts' across the whole repo and found none. This scan can only see import() calls with a literal string specifier -- a dynamic import built from a variable or template literal (e.g. import(`./cmds/${name}.js`)) is invisible to it, so 'found none' means no LITERAL match was found, NOT that nothing imports this. 'scoreStudyPredictions' may still be consumed via such a call. Also verify against consumption this scan cannot see at all (docs examples, published API surface, a runtime-built path/`new Worker(...)`) before deleting.
- `src/dimensional/mathts-unit-delegation.ts` `_multiplyDim`: Checked for a dynamic import() call with a LITERAL string specifier resolving to 'src/dimensional/mathts-unit-delegation.ts' across the whole repo and found none. This scan can only see import() calls with a literal string specifier -- a dynamic import built from a variable or template literal (e.g. import(`./cmds/${name}.js`)) is invisible to it, so 'found none' means no LITERAL match was found, NOT that nothing imports this. '_multiplyDim' may still be consumed via such a call. Also verify against consumption this scan cannot see at all (docs examples, published API surface, a runtime-built path/`new Worker(...)`) before deleting.
- `src/dimensional/mathts-unit-delegation.ts` `_powerDim`: Checked for a dynamic import() call with a LITERAL string specifier resolving to 'src/dimensional/mathts-unit-delegation.ts' across the whole repo and found none. This scan can only see import() calls with a literal string specifier -- a dynamic import built from a variable or template literal (e.g. import(`./cmds/${name}.js`)) is invisible to it, so 'found none' means no LITERAL match was found, NOT that nothing imports this. '_powerDim' may still be consumed via such a call. Also verify against consumption this scan cannot see at all (docs examples, published API surface, a runtime-built path/`new Worker(...)`) before deleting.

## Exports referenced in their own module

No other file imports these names, but their own module uses them.

- `src/atlas/association.ts`: `AssociationKind`
- `src/atlas/benchmark/loader.ts`: `ItemProblem`
- `src/atlas/benchmark/onnx-embedder.ts`: `OnnxDtype`, `OnnxModelFile`, `OnnxModelReport`
- `src/atlas/benchmark/study.ts`: `LabelProblem`
- `src/atlas/chain-pipeline.ts`: `ChainConfirmationRecord`, `ChainPipelineResult`, `ChainRestatementRecord`
- `src/atlas/coverage.ts`: `EvidenceCoverage`, `OverlayBearing`, `OverlayCoverage`, `ReviewStatusBearing`
- `src/atlas/export.ts`: `CombinedAtlasJson`, `CombinedFamilyRecord`
- `src/atlas/link-prediction.ts`: `BootstrapInterval`, `KatzLinkPredictionResult`, `KatzTrial`, `LinkPredictionIntervals`, `ReciprocalRankPermutation`
- `src/atlas/oscillators/norm-transport-witness.ts`: `TransportCircuit`
- `src/atlas/path-bound.ts`: `RouteEnumeration`, `enumerateRoutes`
- `src/atlas/poster/derivations.ts`: `LineContainer`, `PosterConstraint`, `PosterLine`, `PosterProblem`
- `src/atlas/poster/statements.ts`: `Identification`
- `src/atlas/proof-target.ts`: `ProofTargetDraft`
- `src/atlas/witness-dominance.ts`: `DominanceRunResult`
- `src/atlas/witness-numeric.ts`: `ObservedOrder`
- `src/atlas/witness-symbolic.ts`: `NumericProbe`, `NumericProbeKind`, `SymbolicWitnessRunResult`
- `src/atlas/witnesses/quantum-support.ts`: `WickRotatedCoefficients`
- `src/bridges/catalog-types.ts`: `CatalogFiling`, `CatalogReference`, `CatalogRelationRecord`
- `src/bridges/evaluator-inputs.ts`: `ResolvedInput`
- `src/bridges/expr-parse.ts`: `withoutUnreadConstants`
- `src/canonical/structural.ts`: `ChainConfirmation`, `ChainProvisional`, `ChainRestatement`, `StructuralOptions`, `StructuralPair`, `StructuralRelation`
- `src/cases/engine.ts`: `CaseOutputMethod`
- `src/cases/methods.ts`: `CASE_METHODS`, `brownianFaxenRange`, `brownianHydroCorrection`, `brownianHydroDeviation`, `brownianHydroMsdM2`, `brownianLangevinDeviation`, `brownianLangevinMsdM2`, `brownianMemoryAbs`, `brownianMemoryCorrection`, `brownianSphereRegimeAt`, `brownianWallAbs`, `brownianWallMsdM2`, `brownianWallPerpD`, `brownianWallStatic`, `lumpedParentDeviation`, `lumpedSphereCentreK`, `lumpedSphereMeanK`, `lumpedSphereSurfaceK`, `resistorParentVrmsV`, `skinDeltaMaxwellM`, `windowedLinewidthCatalogHz`
- `src/cli/args.ts`: `END_OF_OPTIONS`, `NO_POSITIONALS`
- `src/cli/bindings.ts`: `Assignment`
- `src/cli/command.ts`: `CommandSub`
- `src/cli/commands/atlas.ts`: `command`, `summarizeWitnessRuns`
- `src/cli/commands/audit.ts`: `command`
- `src/cli/commands/axes.ts`: `command`
- `src/cli/commands/candidates.ts`: `command`
- `src/cli/commands/canonical.ts`: `command`
- `src/cli/commands/chain.ts`: `command`
- `src/cli/commands/confront.ts`: `command`
- `src/cli/commands/connectors.ts`: `command`
- `src/cli/commands/coverage.ts`: `command`
- `src/cli/commands/derive.ts`: `command`
- `src/cli/commands/discover.ts`: `command`
- `src/cli/commands/eval.ts`: `command`
- `src/cli/commands/explain.ts`: `command`
- `src/cli/commands/frontier.ts`: `command`
- `src/cli/commands/ground.ts`: `command`
- `src/cli/commands/map.ts`: `command`, `neighbourhood`
- `src/cli/commands/metric.ts`: `command`
- `src/cli/commands/path.ts`: `ToleranceRequest`, `TranslationWithoutBoundError`, `command`, `judgeAtPoint`, `judgeObservable`, `judgeTolerance`, `parseTolerance`, `translatedBound`
- `src/cli/commands/predict.ts`: `command`
- `src/cli/commands/priority.ts`: `command`
- `src/cli/commands/probe.ts`: `command`
- `src/cli/commands/regime.ts`: `command`
- `src/cli/commands/retrieve.ts`: `command`
- `src/cli/commands/search.ts`: `command`
- `src/cli/commands/symbolic.ts`: `command`
- `src/cli/commands/testplan.ts`: `command`
- `src/cli/output.ts`: `JsonEnvelope`, `JsonErrorEnvelope`, `sanitize`
- `src/cli/record-reach.ts`: `REACH_METHOD`, `sourceHash`
- `src/cli/record-tables.ts`: `TableValue`
- `src/cli/search-index.ts`: `PrefixMatch`, `SearchEntry`, `SearchKind`, `SearchMatch`
- `src/cli/statuses.ts`: `StatusDefinition`
- `src/composition/algebraic-equivalence.ts`: `AlgebraicEquivalence`
- `src/composition/axis-audit.ts`: `AxisAuditOptions`, `AxisEvidence`
- `src/composition/canonical-compare.ts`: `ComparisonSource`
- `src/composition/canonical-json.ts`: `JsonProfile`, `RecordEnvironmentSnapshot`, `RecordEnvironmentSources`
- `src/composition/canonical-prefactors.ts`: `CanonicalGroupPrefactor`
- `src/composition/composition-recovery.ts`: `CompositionRecoveryHit`, `CompositionRecoveryPair`, `CompositionRecoveryScan`
- `src/composition/consequence.ts`: `DerivedClaim`
- `src/composition/enumerate.ts`: `EnumerationWithRefusals`, `RelationTableRefusal`
- `src/composition/evaluate-relation.ts`: `Evaluable`
- `src/composition/frontier-account.ts`: `ConfrontationMark`, `ConfrontationMarkStatus`, `FrontierAccountOptions`, `FrontierAccountRow`, `NullResultRow`
- `src/composition/graph-structure.ts`: `COMMUNITY_METHOD`, `LayoutCommunity`, `QuantityGraph`
- `src/composition/grounding.ts`: `IndependentFalsifier`
- `src/composition/identifiability.ts`: `EdgeMonomialReader`, `edgeMonomial`
- `src/composition/mathts-scalar-symbols.ts`: `ScalarSymbol`
- `src/composition/not-composable-seeds.ts`: `NotComposableSeed`
- `src/composition/own-equation-magnitude.ts`: `DerivedMagnitude`, `DerivedMagnitudeRefusal`, `OwnEquationSeeds`
- `src/composition/probe/backend-protocol.ts`: `WorkerProcess`
- `src/composition/probe/power-law.ts`: `MAX_EXPONENT_DENOMINATOR`, `Rational`
- `src/composition/probe/run-manifest.ts`: `ManifestDraft`
- `src/composition/probe/study.ts`: `ClosenessTest`, `ModelKind`, `ReplicationIndependence`, `StudyQuantity`
- `src/composition/rational-exponent.ts`: `DEFAULT_MAX_DENOMINATOR`, `RationalizeOptions`
- `src/composition/scoped-relations.ts`: `ScopedRelation`, `ScopedRelationControl`
- `src/core/assignment.ts`: `SplitAssignment`
- `src/core/format.ts`: `PercentDigits`
- `src/dimensional/ast-leaves.ts`: `ScalarLeaf`
- `src/dimensional/formula-names.ts`: `FormulaName`
- `src/dimensional/mathts-unit-delegation.ts`: `everySymbolInBothTables`
- `src/dimensional/mathts-unit-wrapper.ts`: `MathtsDelegatedReading`
- `src/dimensional/natural-units.ts`: `NaturalPowers`
- `src/dimensional/quantity-registry.ts`: `QuantityKind`, `SignRole`
- `src/dimensional/symbolic-constants.ts`: `ConstantProvenance`, `ConstantRecord`, `NamedConstantValue`
- `src/dimensional/unit-data.ts`: `UnitRow`, `UnitTableData`
- `src/numerical/binding-value.ts`: `BindingValue`
- `src/numerical/gl4-integrator.ts`: `GL4StepResult`
- `src/numerical/input-validation.ts`: `FieldSpec`
- `src/numerical/spacetime-metrics.ts`: `Component`, `CurvatureReport`, `KerrGeodesicSample`, `METRIC_SIGNATURE`
- `src/numerical/statistics.ts`: `RatioSpread`
- `src/numerical/tensor-engine.ts`: `TracedEngineTensor`
- `src/relations/regime-registration.ts`: `RegimeDomainRecord`, `RegimeDomainRegistration`

## Exports not classified

The analysis could not read the source of these names.

_None._
