[Universal Physics Tensor Reference](../../index.md) / atlas

# atlas

<!-- BEGIN GENERATED (api-docs-gen) -->

28 public exports in category **atlas**.

| Export | Kind | Description |
| --- | --- | --- |
| [`ApproximationBound`](ApproximationBound.md) | type | A Lipschitz-plus-offset error bound with a mandatory horizon. |
| [`ATLAS_FAMILIES`](ATLAS_FAMILIES.md) | const | All atlas families, admitted. |
| [`ATLAS_RECORD_SCHEMA_VERSION`](ATLAS_RECORD_SCHEMA_VERSION.md) | const | Record major version of a family record: the `schemaVersion` field of the family files (`oscillators.json`, `diffusion.json`, `waves.json`)  |
| [`AtlasBridge`](AtlasBridge.md) | interface | Field set = Blueprint v2 §3.1 Bridge record + citations. |
| [`AtlasFamily`](AtlasFamily.md) | interface | One atlas family: its models, the bridges between them, and the claimed bridges that were refuted. A rejection is evidence, not an omission, |
| [`AtlasModel`](AtlasModel.md) | interface | One model in the atlas. |
| [`AtlasRejection`](AtlasRejection.md) | interface | A claimed bridge the atlas records as REJECTED, with the reason. |
| [`BoundPair`](BoundPair.md) | interface | The `K`/`delta` pair an `ApproximationBound` composes through. |
| [`composeBoundPath`](composeBoundPath.md) | function | Fold a path of bounds in TRAVERSAL order — `[b1, b2]` means b1 then b2, so the composite is `b2 ∘ b1`. |
| [`composeBounds`](composeBounds.md) | function | Compose two bounds, `outer` after `inner`. |
| [`ComposedPath`](ComposedPath.md) | interface | Result of composeBoundPath. |
| [`CompositionResult`](CompositionResult.md) | type | The result of composing two relations: a relation type, or no composite claim. |
| [`Counterexample`](Counterexample.md) | type | A case a bridge does not cover, and the witness that shows it. |
| [`EvidenceTag`](EvidenceTag.md) | type | What kind of support a record carries. Carried only if its witness passes. |
| [`IDENTITY_BOUND`](IDENTITY_BOUND.md) | const | The two-sided identity of composeBounds: an exact, error-free map. |
| [`LimitCharacter`](LimitCharacter.md) | type | Whether the limit a bridge takes is regular or singular. |
| [`MissingDeltaAtError`](MissingDeltaAtError.md) | class | Thrown when an `approximation` bound is built without the machine form of its `delta`. |
| [`MissingHorizonError`](MissingHorizonError.md) | class | Thrown when an `ApproximationBound` is built without its machine horizon. |
| [`MissingLipschitzError`](MissingLipschitzError.md) | class | Thrown when a bound path has no Lipschitz constant anywhere but at its end. |
| [`NO_PASSING_WITNESSES`](NO_PASSING_WITNESSES.md) | const | The empty passing set, for a caller that genuinely has nothing marked passing. |
| [`NoCompositeClaim`](NoCompositeClaim.md) | type | What `composeRelation` returns when the chain asserts nothing. |
| [`NormTransport`](NormTransport.md) | interface | An exact bridge's declaration of how its map acts on ONE norm, in ONE direction: a bound stated in `from` about `fromModel` becomes a bound  |
| [`NumericWitnessRunResult`](NumericWitnessRunResult.md) | interface | A result that also carries the two-resolution record, when one was produced. |
| [`Regime`](Regime.md) | type | Where in parameter space a model or bridge is claimed to apply. |
| [`RegimeCheck`](RegimeCheck.md) | type | Whether a regime's inequalities were satisfied, violated, or could not be checked. |
| [`RegimeInequality`](RegimeInequality.md) | type | One inequality on a regime coordinate, a π-group or a dimensionless input. |
| [`RelationType`](RelationType.md) | type | The relation a bridge asserts between its premises and its conclusion. |
| [`Witness`](Witness.md) | interface | A named check that supports a record, and the test file that runs it. |

<!-- END GENERATED -->
