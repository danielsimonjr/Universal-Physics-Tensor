[Universal Physics Tensor Reference](../../index.md) / dimensional

# dimensional

<!-- BEGIN GENERATED (api-docs-gen) -->

112 public exports in category **dimensional**.

| Export | Kind | Description |
| --- | --- | --- |
| [`ACCELERATION`](ACCELERATION.md) | const | Acceleration, metre per second squared. |
| [`ACTION`](ACTION.md) | const | Action, joule second (the dimension of hbar). |
| [`add`](add.md) | function | Dimensional sum: requires equal dimensions, else throws `DimensionMismatchError`. |
| [`AffineTemperature`](AffineTemperature.md) | type | An affine temperature scale: a lone `degC` or `degF`. |
| [`AmbiguousUnitError`](AmbiguousUnitError.md) | class | A unit expression has more than one reading. The readings have different dimensions. The error keeps the readings in codepoint order. As a r |
| [`AREA`](AREA.md) | const | Area, square metre. |
| [`ArrowOfTime`](ArrowOfTime.md) | type | Arrow-of-time tag for an electromagnetic gauge potential. |
| [`BetaFunctionNode`](BetaFunctionNode.md) | interface | AST node for a single β-function in a multi-coupling RG flow. |
| [`BetaFunctionValidationResult`](BetaFunctionValidationResult.md) | interface | Result of validating a `BetaFunctionNode`. |
| [`BianchiResidualNode`](BianchiResidualNode.md) | type | AST node for the cyclic second-Bianchi-identity residual, built by `bianchiResidual`. |
| [`buckinghamPi`](buckinghamPi.md) | function | Enumerate the Buckingham-π groups of a dimensional variable set. Returns the rank, the count n − r, and a null-space basis of dimensionless  |
| [`BuckinghamResult`](BuckinghamResult.md) | interface | Result of {@link buckinghamPi}. |
| [`BuckinghamVerdict`](BuckinghamVerdict.md) | type | The dimensional closure of a variable set. |
| [`CHARGE`](CHARGE.md) | const | Electric charge, coulomb (ampere second). |
| [`christoffel`](christoffel.md) | function | Christoffel symbol Γ^λ_μν = (1/2) g^λρ (∂_μ g_ρν + ∂_ν g_ρμ − ∂_ρ g_μν). |
| [`ConservedChargeNode`](ConservedChargeNode.md) | interface | A conserved charge: a Killing vector contracted with a momentum. |
| [`ConvertedValue`](ConvertedValue.md) | interface | A value converted into a declared unit. |
| [`convertValue`](convertValue.md) | function | Convert `raw` (`<number>[unit]`) into `target` (a unit expression). A bare number is taken to be in `target` already. The dimensions must ag |
| [`CosmologicalConstantNode`](CosmologicalConstantNode.md) | interface | The cosmological constant Λ, with its dimension and optional numeric value. |
| [`CovariantDerivativeNode`](CovariantDerivativeNode.md) | interface | AST node for the covariant derivative ∇_μ of a tensor expression. |
| [`CovariantIndex`](CovariantIndex.md) | interface | A strictly-lower tensor index. |
| [`CurvatureCompositeNode`](CurvatureCompositeNode.md) | type | Generic factory type for all curvature-composite AST nodes. |
| [`CurvatureKind`](CurvatureKind.md) | type | Discriminants for curvature-composite AST nodes. |
| [`Dimension`](Dimension.md) | interface | SI dimensional types. |
| [`DimensionalDeterminationResult`](DimensionalDeterminationResult.md) | interface | Result of {@link dimensionallyDetermines}. |
| [`dimensionallyDetermines`](dimensionallyDetermines.md) | function | Does the governing set fix the target UP TO A DIMENSIONLESS CONSTANT? |
| [`DimensionalVariable`](DimensionalVariable.md) | interface | A named physical quantity with a dimension — the enumerator's input. Structurally satisfied by a composition `Quantity`. |
| [`DIMENSIONLESS`](DIMENSIONLESS.md) | const | Every base exponent zero: the dimension of a pure number or a dimensionless group. |
| [`DimensionMismatchError`](DimensionMismatchError.md) | class | Thrown by add/sub and equation-level checks when dimensions disagree. |
| [`divide`](divide.md) | function | Quotient of two dimensions: exponents subtract per base. |
| [`DuplicateCoordinateWarning`](DuplicateCoordinateWarning.md) | class | Emitted (not thrown) via `process.emitWarning` when a covariant-derivative's `wrt` coordinate label collides with an existing free index of  |
| [`einstein`](einstein.md) | function | Build the Einstein tensor G_μν = R_μν − ½ R g_μν as a composite ExprNode. |
| [`EinsteinFieldEquationNode`](EinsteinFieldEquationNode.md) | interface | AST node for the Einstein field equation G_μν + Λ g_μν = (8πG/c⁴) T_μν. |
| [`EinsteinFieldEquationValidationResult`](EinsteinFieldEquationValidationResult.md) | interface | Result of validating an EinsteinFieldEquationNode. |
| [`EinsteinTensorNode`](EinsteinTensorNode.md) | type | AST node for the Einstein tensor G_μν, built by `einstein`. |
| [`ENERGY`](ENERGY.md) | const | Energy, joule (kilogram square metre per second squared). |
| [`ENTROPY`](ENTROPY.md) | const | Entropy, joule per kelvin. |
| [`equals`](equals.md) | function | True iff two dimensions have equal exponents on every base, within `EXPONENT_TOL` so floating-point round-off in fractional exponents does n |
| [`ExprNode`](ExprNode.md) | type | Any node of a dimensional expression: scalar, calculus, tensor, curvature or field-equation. |
| [`FORCE`](FORCE.md) | const | Force, newton (kilogram metre per second squared). |
| [`format`](format.md) | function | Format a `Dimension` for human display. |
| [`FREQUENCY`](FREQUENCY.md) | const | Frequency, per second (hertz). |
| [`FriedmannEquationNode`](FriedmannEquationNode.md) | interface | AST node for the modified Friedmann equation |
| [`FriedmannEquationValidationResult`](FriedmannEquationValidationResult.md) | interface | Result of validating a `FriedmannEquationNode`. Mirrors `KleinGordonEquationValidationResult` shape. |
| [`FriedmannVariant`](FriedmannVariant.md) | type | Tag for the cosmological regime a `FriedmannEquationNode` represents. Each variant identifies a structural pattern of deviation from canonic |
| [`GaugeFieldNode`](GaugeFieldNode.md) | interface | AST node for an electromagnetic gauge potential A_μ with an explicit arrow-of-time tag. |
| [`inferDimensionForBridge`](inferDimensionForBridge.md) | function | Infer the SI dimension of a bridge expression and cross-check it against the catalog record when that record declares one. |
| [`inferUnknownDimension`](inferUnknownDimension.md) | function | Infer the dimension of `unknown` in `expr` such that `expr` has dimension `targetDim`, or `null` when it is not uniquely determined. |
| [`KillingVectorNode`](KillingVectorNode.md) | interface | A Killing vector field, with its vector and the metric it preserves. |
| [`KleinGordonEquationNode`](KleinGordonEquationNode.md) | interface | AST node for `(□ + m²) φ = J`. |
| [`KleinGordonEquationValidationResult`](KleinGordonEquationValidationResult.md) | interface | Result of validating a `KleinGordonEquationNode`. Mirrors `EinsteinFieldEquationValidationResult` shape. |
| [`KretschmannScalarNode`](KretschmannScalarNode.md) | type | AST node for the Kretschmann scalar K = R_{ρσμν} R^{ρσμν}. |
| [`KretschmannScalarValidationResult`](KretschmannScalarValidationResult.md) | interface | Result of validating a KretschmannScalarNode. |
| [`KroneckerDeltaNode`](KroneckerDeltaNode.md) | interface | The Kronecker delta, with its tensor indices and dimension. |
| [`LENGTH`](LENGTH.md) | const | Length, metre (L to the first power, every other exponent zero). |
| [`MASS`](MASS.md) | const | Mass, kilogram. |
| [`MetricTensorNode`](MetricTensorNode.md) | interface | A metric tensor, with its name, indices, signature and dimension. |
| [`multiply`](multiply.md) | function | Product of two dimensions: exponents add per base. |
| [`ParsedUnit`](ParsedUnit.md) | interface | A unit, as a scale to SI base units and a dimension. |
| [`parseUnit`](parseUnit.md) | function | Parse a unit expression; the empty string is dimensionless. |
| [`PiGroup`](PiGroup.md) | interface | A dimensionless power-product of the input variables (integer exponents; the conventional form). No value — π-groups carry FORM, not magnitu |
| [`power`](power.md) | function | Raise a dimension to a (possibly fractional) power: exponents scale by `n`. |
| [`POWER`](POWER-const-2.md) | const | Power, watt (joule per second). |
| [`RationalizationError`](RationalizationError.md) | class | Rationalization failed: a dimension exponent is not a small rational. |
| [`resolveQuantityName`](resolveQuantityName.md) | function | The catalog or parameter name `name` means. |
| [`rgCoupling`](rgCoupling.md) | function | Construct an `RGCouplingNode` with the dimensionless invariant pre-applied. Convenience helper — callers may also build the node literal dir |
| [`RGCouplingNode`](RGCouplingNode.md) | interface | AST node for a single dimensionless RG coupling (e.g. `g`, `λ`). |
| [`ricci`](ricci.md) | function | Build the Ricci tensor R_μν = R^λ_{μλν} as a composite ExprNode. |
| [`RicciTensorNode`](RicciTensorNode.md) | type | AST node for the Ricci tensor R_μν, built by `ricci`. |
| [`RiemannTensorNode`](RiemannTensorNode.md) | type | The Riemann curvature tensor, with one upper and three lower indices. |
| [`Role`](Role.md) | type | The semantic class of a tensor symbol: coordinate, field or constant. |
| [`ScalarFieldNode`](ScalarFieldNode.md) | interface | Scalar field node — a typed wrapper around a rank-0 (scalar) AST value with explicit dimension + symmetry markers. Minimal so the Klein-Gord |
| [`StressEnergyTensorNode`](StressEnergyTensorNode.md) | interface | The symmetric stress-energy tensor T, with its indices and component dimension. |
| [`substituteSymbolDim`](substituteSymbolDim.md) | function | Rebuild `node`, replacing the dimension of every `symbol` named `name` with `dim`. Walks the scalar arms (`symbol`/`op`/`transcendental`/`ab |
| [`subtract`](subtract.md) | function | Dimensional difference: requires equal dimensions, else throws `DimensionMismatchError`. |
| [`TEMPERATURE`](TEMPERATURE.md) | const | Thermodynamic temperature, kelvin. |
| [`TemperatureReading`](TemperatureReading.md) | type | How a temperature value is read: as a point on the scale, or as a difference. |
| [`TensorIndex`](TensorIndex.md) | interface | One index of a tensor: its label and whether it is upper or lower. |
| [`TensorPartialDerivativeNode`](TensorPartialDerivativeNode.md) | interface | The partial derivative of an expression, taken on a covariant index. |
| [`TensorProductNode`](TensorProductNode.md) | interface | An Einstein-summation product of tensor and scalar operands. |
| [`TensorSymbolNode`](TensorSymbolNode.md) | interface | A named tensor, with its indices, dimension and optional role. |
| [`TensorTraceNode`](TensorTraceNode.md) | interface | AST node for the trace operation `T = g^μν T_μν`. |
| [`TensorTraceOptions`](TensorTraceOptions.md) | interface | Options for `validateTensorTrace`. |
| [`TensorTraceValidationResult`](TensorTraceValidationResult.md) | interface | Result of validating a `TensorTraceNode`. The trace collapses all free indices — the result is a scalar. |
| [`TIME`](TIME.md) | const | Time, second. |
| [`TimeSymmetryPredicateNode`](TimeSymmetryPredicateNode.md) | interface | AST predicate node for the Wheeler-Feynman time-symmetry condition. |
| [`TimeSymmetryPredicateValidationResult`](TimeSymmetryPredicateValidationResult.md) | interface | Result of validating a `TimeSymmetryPredicateNode`. |
| [`TracableTensorNode`](TracableTensorNode.md) | interface | Minimal interface for rank-2 tensors that can be traced via `TensorTraceNode`. Any rank-2 lower-lower node satisfies this: `TensorSymbolNode |
| [`TranscendentalFn`](TranscendentalFn.md) | type | Elementwise transcendental functions usable in a `transcendental` node. All take a DIMENSIONLESS argument and return a DIMENSIONLESS result. |
| [`UnitError`](UnitError.md) | class | The base of every error the unit readers throw: `parseUnit` for text that is not a unit expression (for example a number with a unit), `conv |
| [`UnitMode`](UnitMode.md) | type | Which constants may be set to 1. |
| [`UnitRefusedError`](UnitRefusedError.md) | class | A unit the reader recognizes and refuses: a logarithmic or ratio unit, an ambiguous name such as `ton`, or an invalid temperature spelling. |
| [`UnknownUnitError`](UnknownUnitError.md) | class | A symbol no table row and no prefix spells. |
| [`UpperIndex`](UpperIndex.md) | interface | A strictly-upper tensor index. |
| [`UPTError`](UPTError.md) | class | Base class for all UPT-source errors. |
| [`validate`](validate.md) | function | Validate a single scalar/tensor `ExprNode`: infer its dimension and collect any consistency violations. `ok` is true iff a dimension was inf |
| [`validateBetaFunction`](validateBetaFunction.md) | function | Validate a `BetaFunctionNode`. |
| [`validateEinsteinFieldEquation`](validateEinsteinFieldEquation.md) | function | Validate an `einstein-equation` node. |
| [`validateEquation`](validateEquation.md) | function | Validate an equation `lhs = rhs`: both sides must infer a dimension, the two dimensions must match, and free-index valence must agree (so a  |
| [`validateFriedmannEquation`](validateFriedmannEquation.md) | function | Validate a `friedmann-equation` node. |
| [`validateGaugeField`](validateGaugeField.md) | function | Validate a `GaugeFieldNode`. |
| [`validateInverseMetricPair`](validateInverseMetricPair.md) | function | Opt-in symbolic InverseMetricInconsistencyWarning check. Given a lower/upper metric pair, returns a deduplicated (at most one) warning- seve |
| [`validateKleinGordonEquation`](validateKleinGordonEquation.md) | function | Validate a `klein-gordon-equation` node. |
| [`validateKretschmannScalar`](validateKretschmannScalar.md) | function | Validate a `kretschmann-scalar` node. |
| [`validateRGCoupling`](validateRGCoupling.md) | function | Validate an `RGCouplingNode`. |
| [`validateTensorTrace`](validateTensorTrace.md) | function | Validate a `tensor-trace` node. |
| [`validateTimeSymmetryPredicate`](validateTimeSymmetryPredicate.md) | function | Validate a `TimeSymmetryPredicateNode`. |
| [`ValidationResult`](ValidationResult.md) | interface | The result of validating one expression: its verdict, dimension, free indices and violations. |
| [`Variance`](Variance.md) | type | The position of a tensor index: upper (contravariant) or lower (covariant). |
| [`VELOCITY`](VELOCITY.md) | const | Velocity, metre per second. |
| [`Violation`](Violation.md) | interface | One dimensional violation that validation found in an expression. |
| [`WeylTensorNode`](WeylTensorNode.md) | type | The Weyl curvature tensor, the trace-free part of the Riemann tensor. |

<!-- END GENERATED -->
