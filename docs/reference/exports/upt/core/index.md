[Universal Physics Tensor Reference](../../index.md) / core

# core

<!-- BEGIN GENERATED (api-docs-gen) -->

82 public exports in category **core**.

| Export | Kind | Description |
| --- | --- | --- |
| [`ALPHA`](ALPHA.md) | const | Fine-structure constant α (dimensionless). CODATA 2022. |
| [`attachRegimesToCell`](attachRegimesToCell.md) | function | Attach regime values to a cell by its `id`. Per P5 Adam-M1 resolution, regimes ride on a sibling registry rather than as a `BridgeCell.regim |
| [`Axes`](Axes.md) | const | The canonical `Axes` registry. Same object across all import sites; entry references stable across all reads. |
| [`AxesRegistry`](AxesRegistry.md) | interface | Outer registry shape. Frozen at module load; per-namespace sub-objects also frozen. |
| [`AxisConvenience`](AxisConvenience.md) | type | The shape of the per-axis `define*` helpers: a {@link RegimeSpec} with the axis already fixed, returning the registered value. |
| [`AxisMergeError`](AxisMergeError.md) | class | Thrown by `mergeAxes` when the request is malformed: fewer than two keys, an unknown key, keys that are not a contiguous run of engine-axis  |
| [`AxisMismatchError`](AxisMismatchError.md) | class | Thrown by `contract` when two `UniversalIndex` values share an `id` but disagree on `axis`. Per Decision #7, this is a physics error caught  |
| [`AxisName`](AxisName.md) | type | Axis names include the physics namespaces in `Axes` and two non-enumerable integer axes, `dimension` and `topology`. |
| [`AxisOrderError`](AxisOrderError.md) | class | Thrown by the `LabeledTensor` constructor when an explicit `axisOrder` is not a valid permutation of the label keys (wrong length, a key tha |
| [`AxisSplitError`](AxisSplitError.md) | class | Thrown by `splitAxis` when the request is malformed: an unknown key, fewer than two parts, a non-positive/non-integer part size, a size prod |
| [`B_WIEN_SI`](B_WIEN_SI.md) | const | Wien displacement-law constant b = λ_max·T (m·K). CODATA 2022. |
| [`BCS_GAP_RATIO`](BCS_GAP_RATIO.md) | const | Weak-coupling BCS gap ratio 2Δ(0)/(k_B T_c) = 2π e^{−γ}. |
| [`BridgeCell`](BridgeCell.md) | interface | Cell variant representing a bridge equation between regimes. 1:1 field-shape correspondence with `BridgeEquation` from `src/core/types.ts:12 |
| [`BridgeEquation`](BridgeEquation.md) | interface | Bridge equation connecting different regimes |
| [`C_SI`](C_SI.md) | const | Speed of light in vacuum (m/s). Exact SI definition since 1983. |
| [`Cell`](Cell.md) | type | The disjoint union of all `Cell` variants. Consumers narrow via `switch (cell.kind)` with an exhaustive `_exhaustive: never` arm. |
| [`CellBase`](CellBase.md) | interface | Fields common to every `Cell` variant. Each variant extends this with a `kind` discriminator and variant-specific fields. The `equation` fie |
| [`CellConfidence`](CellConfidence.md) | type | Epistemic confidence vocabulary for `Cell` variants. Matches the `'established' \| 'speculative' \| 'highly-speculative'` portion of `Bridge |
| [`compose`](compose.md) | function | Builds a UniversalTensor from arrays of law, bridge and emergence cells, adding each cell to a new tensor created with the supplied TensorCo |
| [`defineDimension`](defineDimension.md) | function | Register a regime on the `'dimension'` axis. |
| [`defineForce`](defineForce.md) | function | Register a regime on the `'force'` axis. |
| [`defineInformation`](defineInformation.md) | function | Register a regime on the `'information'` axis. |
| [`defineRegime`](defineRegime.md) | function | Register a regime under its `(axis, tag)` coordinate. Idempotent for identical re-registrations; throws `RegimeCollisionError` for the same  |
| [`defineScale`](defineScale.md) | function | Register a regime on the `'scale'` axis. |
| [`defineSymmetry`](defineSymmetry.md) | function | Register a regime on the `'symmetry'` axis. |
| [`defineTopology`](defineTopology.md) | function | Register a regime on the `'topology'` axis. |
| [`E_SI`](E_SI.md) | const | Elementary charge (C). Exact SI definition since 2019. |
| [`EmergenceCell`](EmergenceCell.md) | interface | Cell variant representing an emergent phenomenon. 1:1 field-shape correspondence with `EmergentPhenomenon` from `src/core/types.ts:155`, exc |
| [`EmergentPhenomenon`](EmergentPhenomenon.md) | interface | Emergent phenomenon from higher-order correlations |
| [`FluxDiagnostic`](FluxDiagnostic.md) | interface | A single rule-evaluation outcome surfaced to consumers via `fluxDiagnostics()` or `FluxViolationError`. Severity follows the info/warning/er |
| [`FluxReport`](FluxReport.md) | interface | Aggregated report returned by `runRules()` / consumer-facing `fluxDiagnostics()`. Per-tier counts are pre-computed for cheap consumer-side b |
| [`FluxRuleKind`](FluxRuleKind.md) | type | Discriminated tag for the in-tree flux rules. Adding a new rule kind forces a compile-time update to every `switch` over this union via the  |
| [`FluxViolationError`](FluxViolationError.md) | class | Thrown when `UniversalTensor.addCell` rejects a cell before modifying storage. Coordinate checks reject a bridge with identical endpoints, a |
| [`Force`](Force.md) | type | Fundamental forces |
| [`ForceAxes`](ForceAxes.md) | type | The force namespace of {@link AxesRegistry}: one index per `Force`. |
| [`G_SI`](G_SI.md) | const | Newtonian gravitational constant (m³ kg⁻¹ s⁻²). CODATA 2022. |
| [`getCellRegimes`](getCellRegimes.md) | function | Get the regimes attached to a cell by its `id`. Returns `undefined` if no regimes are attached. |
| [`GM_SUN_SI`](GM_SUN_SI.md) | const | Nominal solar gravitational parameter (GM)☉ (m³ s⁻²), IAU 2015 Resolution B3. |
| [`H_SI`](H_SI.md) | const | Planck constant (J·s). Exact SI definition since 2019. |
| [`H0_SI`](H0_SI.md) | const | Hubble parameter H₀ (s⁻¹). |
| [`HBAR_SI`](HBAR_SI.md) | const | Reduced Planck constant h/(2π) (J·s). Exact, from the 2019 SI definition of h. The CODATA display `1.054571817e-34` is that quotient truncat |
| [`IdentityConflictError`](IdentityConflictError.md) | class | Thrown by `contract` when the same `UniversalIndexId` appears in more than one non-contracted (free) position across the two operands. Same  |
| [`IndexNameMismatchError`](IndexNameMismatchError.md) | class | Thrown by `contract` when both operands carry the same index `name` and those occurrences do not all share one `UniversalIndexId`. |
| [`InformationAxes`](InformationAxes.md) | type | The information namespace of {@link AxesRegistry}: one index per `InformationMeasure`. |
| [`InformationMeasure`](InformationMeasure.md) | type | Information-theoretic measures used to classify catalog entries that touch the information ↔ geometry bridge axis. |
| [`JOSEPHSON_CONSTANT_SI`](JOSEPHSON_CONSTANT_SI.md) | const | Josephson constant K_J = 2e/h (Hz/V). |
| [`K_B_SI`](K_B_SI.md) | const | Boltzmann constant (J/K). Exact SI definition since 2019. |
| [`L_P_SI`](L_P_SI.md) | const | Planck length √(ℏG/c³) (m). CODATA 2022. |
| [`LabeledTensor`](LabeledTensor.md) | class | Wraps an engine tensor together with its TensorEngine and a record of UniversalIndex labels, one label per tensor axis, so contractions and  |
| [`LabeledTensorConstructionError`](LabeledTensorConstructionError.md) | class | Thrown by the `LabeledTensor` constructor when the labels record doesn't agree with the underlying tensor's rank (`Object.keys(labels).lengt |
| [`LANE_EMDEN_OMEGA3`](LANE_EMDEN_OMEGA3.md) | const | Lane-Emden n=3 dimensionless radius used by the white-dwarf mass. |
| [`LawCell`](LawCell.md) | interface | Cell variant representing a known physical law. 1:1 field-shape correspondence with `PhysicalLaw` from `src/core/types.ts:88`, except `confi |
| [`listRegimesByAxis`](listRegimesByAxis.md) | function | Enumerate all regimes registered under a given axis. Returns a snapshot array (safe to iterate without holding a registry reference). |
| [`lookupRegime`](lookupRegime.md) | function | Look up a registered regime by `(axis, tag)`. Returns `undefined` if not registered. |
| [`LORENZ_NUMBER_SI`](LORENZ_NUMBER_SI.md) | const | Lorenz number L = (π²/3) (k_B/e)² (W Ω K⁻²). |
| [`M_E_SI`](M_E_SI.md) | const | Electron mass (kg), CODATA 2022. The thermal-wavelength example at the Hawking temperature uses this mass (Adam vet A-5). |
| [`M_P_SI`](M_P_SI.md) | const | Planck mass √(ℏc/G) (kg). CODATA 2022. |
| [`M_PROTON_SI`](M_PROTON_SI.md) | const | Proton mass (kg). CODATA 2022. Shared by the Eddington evaluator and `upt eval` (`m_p`, `m_proton`). Not the Planck mass `M_P_SI`. |
| [`M_SUN_KG`](M_SUN_KG.md) | const | Solar mass in kilograms. The same value as {@link M_SUN_SI}. |
| [`M_SUN_SI`](M_SUN_SI.md) | const | Solar mass (kg). IAU 2015 nominal value rounded to the repo-conventional literal (used by the BE-42 docstring, the bridge-gradient tests, an |
| [`makeIndex`](makeIndex.md) | function | Factory: construct a fresh `UniversalIndex<Axis>` with a freshly generated UUID. Each call returns a NEW identity — two consecutive `makeInd |
| [`MakeIndexOptions`](MakeIndexOptions.md) | interface | Options accepted by `makeIndex` beyond the required `axis` + `name` arguments. All optional per the §2.2 sketch. |
| [`PhysicalConstants`](PhysicalConstants.md) | const | Physical constants used in computations: a projection of `core/constants.ts`, the one owner of the values. |
| [`PhysicalLaw`](PhysicalLaw.md) | interface | Known physical law representation |
| [`PhysicalScale`](PhysicalScale.md) | type | Physical scales represented in the tensor |
| [`provenanceFor`](provenanceFor.md) | function | Get the provenance of a specific `(axis, tag)` regime. Helper for audit-tooling that needs to know who registered what. |
| [`RankPreservationError`](RankPreservationError.md) | class | Thrown by `reshape` when the requested shape would change the tensor rank. Use `mergeAxes` to combine axes or `splitAxis` to divide an axis. |
| [`RegimeCollisionError`](RegimeCollisionError.md) | class | Thrown when `defineRegime` receives a spec that contradicts an already-registered (axis, tag) pair. Carries both specs for diagnosis. Per P5 |
| [`RegimeProvenance`](RegimeProvenance.md) | interface | Provenance for a registered regime. Tracks WHO registered the regime (the catalog source or downstream package name) and WHEN. Per P5 Decisi |
| [`RegimeSpec`](RegimeSpec.md) | interface | Spec passed to `defineRegime` to register a new regime value under a given axis. The `provenance.registeredAt` field is filled by `defineReg |
| [`RegimeValueBase`](RegimeValueBase.md) | interface | The base shape every registered regime carries. Implementation detail: callers always interact via the per-axis convenience APIs (`defineSca |
| [`ScaleAxes`](ScaleAxes.md) | type | The scale namespace of {@link AxesRegistry}: one index per `PhysicalScale`. |
| [`Symmetry`](Symmetry.md) | type | Symmetry types. |
| [`SymmetryAxes`](SymmetryAxes.md) | type | The symmetry namespace of {@link AxesRegistry}: one index per `Symmetry`. |
| [`T_P_SI`](T_P_SI.md) | const | Planck time √(ℏG/c⁵) (s). CODATA 2022. |
| [`TensorConfig`](TensorConfig.md) | interface | Tensor configuration for initialization |
| [`TensorIndices`](TensorIndices.md) | interface | Tensor indices for addressing specific components |
| [`THOMSON_CROSS_SECTION_SI`](THOMSON_CROSS_SECTION_SI.md) | const | Thomson cross section (m²). |
| [`UniversalIndex`](UniversalIndex.md) | interface | A single physics-axis identity. `id` is the matching predicate for `LabeledTensor.contract` (Decision #3): two `UniversalIndex` values contr |
| [`UniversalIndexId`](UniversalIndexId.md) | type | Branded UUID type for `UniversalIndex.id`. Carries a nominal-type brand so that consumers can't accidentally pass a plain string where an in |
| [`UniversalTensor`](UniversalTensor.md) | class | The rank-6 universal physics tensor, a sparse store of physical-law, bridge-equation and emergent-phenomenon entries indexed by regime coord |
| [`VON_KLITZING_SI`](VON_KLITZING_SI.md) | const | von Klitzing constant R_K = h/e² (ohm). |

<!-- END GENERATED -->
