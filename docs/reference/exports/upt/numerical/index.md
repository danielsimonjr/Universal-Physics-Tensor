[Universal Physics Tensor Reference](../../index.md) / numerical

# numerical

<!-- BEGIN GENERATED (api-docs-gen) -->

61 public exports in category **numerical**.

| Export | Kind | Description |
| --- | --- | --- |
| [`bianchiResidual`](bianchiResidual.md) | function | Build the second-Bianchi-identity residual `B_{λμνρσ}` as a composite object with both an AST representation and evaluator closures. |
| [`checkKillingEquation`](checkKillingEquation.md) | function | Check the Killing equation ∇_μ ξ_ν + ∇_ν ξ_μ = 0 at `x` against a tolerance. |
| [`ChristoffelAccess`](ChristoffelAccess.md) | type | Layout-agnostic Christoffel accessor. |
| [`ChristoffelAtFn`](ChristoffelAtFn.md) | type | A Christoffel producer: the {@link ChristoffelAccess} at a 4-position. |
| [`computeKretschmann`](computeKretschmann.md) | function | Kretschmann invariant K = R_{ρσμν} R^{ρσμν}. |
| [`CovariantEikonalInputs`](CovariantEikonalInputs.md) | interface | Input parameters for the covariant-eikonal method, used by catalog relation be-37. |
| [`CovariantEikonalResult`](CovariantEikonalResult.md) | interface | Result of `evaluateCovariantEikonalNumerical`. |
| [`EinsteinEquationResidualInput`](EinsteinEquationResidualInput.md) | interface | Input bag for `evaluateEinsteinEquationResidual`. |
| [`EinsumContraction`](EinsumContraction.md) | interface | One contracted index: the two (operand, axis) coordinates that the Einstein summation pairs and sums over. Named by the public {@link Einsum |
| [`EinsumFreeAxis`](EinsumFreeAxis.md) | interface | One surviving (free) index in the einsum output, in output-axis order: the operand and the axis of that operand it comes from. Exported beca |
| [`EinsumSpec`](EinsumSpec.md) | interface | The engine-agnostic einsum plan produced by lowering.ts. |
| [`EngineCapabilityError`](EngineCapabilityError.md) | class | Thrown when a TensorEngine method required for an operation is not implemented by the active engine. Call `hasAutogradSupport(engine)` befor |
| [`EngineTensor`](EngineTensor.md) | interface | Opaque rank-N tensor handle. Each engine backs it with its own storage (Float64Array, a MathTS Tensor, a future WASM offset); consumers see  |
| [`evaluateConservedCharge`](evaluateConservedCharge.md) | function | Evaluate the conserved charge Q = ξ^μ p_μ at point x along a geodesic. |
| [`evaluateCovariantEikonalNumerical`](evaluateCovariantEikonalNumerical.md) | function | Covariant-eikonal method, used by catalog relation be-37. |
| [`evaluateEinsteinEquationResidual`](evaluateEinsteinEquationResidual.md) | function | Evaluate the Einstein-equation scale-normalized residual at the given point. |
| [`evaluateKGDispersionResidual`](evaluateKGDispersionResidual.md) | function | Evaluate the dimensionless free-field Klein-Gordon dispersion residual |
| [`evaluateMetricInverse`](evaluateMetricInverse.md) | function | Compute ‖g⁻¹g − I‖_∞ and, if it exceeds tolerance, return a warning. |
| [`evaluateNumerical`](evaluateNumerical.md) | function | Evaluate a validated AST to plain JS. |
| [`evaluateNumericalRaw`](evaluateNumericalRaw.md) | function | Evaluate to a live EngineTensor for chaining workloads. |
| [`EvaluateOptions`](EvaluateOptions.md) | interface | Per-call options for the `evaluateNumerical*` entry points. |
| [`findPerihelion`](findPerihelion.md) | function | Find the perihelion (inner radial turning point) on a snapshot stream. |
| [`FindPerihelionOptions`](FindPerihelionOptions.md) | interface | Options for {@link findPerihelion}. |
| [`FormulaDimensionError`](FormulaDimensionError.md) | class | A formula cannot be dimensionally analyzed (undeclared symbol, variable exponent, transcendental of a dimensional argument, unsupported node |
| [`ForwardGradResult`](ForwardGradResult.md) | interface | Result of a forward-mode automatic differentiation pass. `value` is f(x); `jacobian` is the Jacobian of f at x (Jvp with tangent 1). |
| [`fromGeometrized`](fromGeometrized.md) | function | Geometrized (G = c = 1) → SI. |
| [`GeodesicIntegratorInputs`](GeodesicIntegratorInputs.md) | interface | Input bundle for `integrateGeodesic`. |
| [`GeodesicIntegratorResult`](GeodesicIntegratorResult.md) | interface | Result of `integrateGeodesic`. |
| [`geometrizedFactor`](geometrizedFactor.md) | function | The single SI→geometrized conversion factor for `dim`: `G^M · c^(T − 2M)` (only the mass and time exponents enter). Shared by `toGeometrized |
| [`getActiveEngine`](getActiveEngine.md) | function | The TensorEngine used by the `evaluateNumerical*` entry points when no per-call `EvaluateOptions.engine` is supplied. Always a `MathTSEngine |
| [`GL4Options`](GL4Options.md) | interface | Options for `integrateGeodesicGL4`. |
| [`GL4Snapshot`](GL4Snapshot.md) | interface | Per-step snapshot recorded by the integrator. `v` (the contravariant 4-velocity v^μ = g^{μν} p_ν) is declared optional and is never emitted: |
| [`GL4State`](GL4State.md) | interface | Canonical (x, p) phase-space state for the geodesic flow on T*M. |
| [`GridField`](GridField.md) | interface | A sampled field on a regular grid — part of the public `NumericalInputs` contract (`NumericalInputs.grids`), consumed by the 'grid' numerica |
| [`hasAutogradSupport`](hasAutogradSupport.md) | function | Returns `true` iff the engine implements both `forwardGrad` and `reverseGrad`. Use this before invoking AD methods so callers get a clear ca |
| [`integrateGeodesic`](integrateGeodesic.md) | function | Numerically integrate the geodesic equation for a timelike (or null) worldline in an arbitrary curved spacetime using a fixed-step classical |
| [`integrateGeodesicGL4`](integrateGeodesicGL4.md) | function | GL4 symplectic integrator on the canonical (x, p) geodesic Hamiltonian. |
| [`KGDispersionResidualInput`](KGDispersionResidualInput.md) | interface | Input bag for {@link evaluateKGDispersionResidual}. |
| [`KGPlaneWaveVerifyInput`](KGPlaneWaveVerifyInput.md) | interface | Input bag for {@link verifyKleinGordonPlaneWave}. |
| [`KGPlaneWaveVerifyResult`](KGPlaneWaveVerifyResult.md) | interface | Result of {@link verifyKleinGordonPlaneWave}. |
| [`KillingEquationCheck`](KillingEquationCheck.md) | interface | Result of {@link checkKillingEquation}. |
| [`KillingEquationOptions`](KillingEquationOptions.md) | interface | Options for {@link verifyKillingEquation}. |
| [`KillingFn`](KillingFn.md) | type | A Killing-field factory: returns the field ξ^μ(x) as a function of the 4-position. |
| [`KillingMetricFn`](KillingMetricFn.md) | type | A covariant metric closure for the Killing checks: `g(x)[μ][ν] = g_{μν}(x)`, nested. |
| [`MetricClosure`](MetricClosure.md) | type | Coordinate-dependent metric closure: maps a coordinate 4-vector to a 4×4 covariant or contravariant metric matrix. |
| [`NestedArray`](NestedArray.md) | type | A scalar, arbitrarily nested arrays of scalars, or a flat `Float64Array` of components in row-major order. |
| [`NonGeometrizableDimensionError`](NonGeometrizableDimensionError.md) | class | A dimension carries a non-c/G base (I/Θ/N/J ≠ 0) and cannot be geometrized by c and G alone (k_B / ε₀ extensions are out of scope for this i |
| [`NumericalBackendError`](NumericalBackendError.md) | class | Error type thrown by the numerical-contraction backend. Subclass of `UPTError` so consumers can discriminate UPT-source errors with `instanc |
| [`NumericalInputs`](NumericalInputs.md) | interface | Concrete inputs for a numerical evaluation. See v0.3.5-Design.md §5. |
| [`NumericalRawResult`](NumericalRawResult.md) | interface | Result of `evaluateNumericalRaw` — carries a live `EngineTensor` for chaining workloads; the caller must `dispose()` it. |
| [`NumericalResult`](NumericalResult.md) | interface | Plain-JS result of `evaluateNumerical`. |
| [`ParsedPhysics`](ParsedPhysics.md) | interface | A parsed physics expression: its dimensional `ExprNode` + inferred dimension. |
| [`parsePhysics`](parsePhysics.md) | function | Parse physics text to a dimensional `ExprNode` + its inferred dimension. The single public string→`ExprNode` entry point. |
| [`PerihelionResult`](PerihelionResult.md) | interface | Result of `findPerihelion`: the τ at the radial turning point, the interpolated 4-coordinate, and the orbital phase `phi = x[3]`. |
| [`ReverseGradResult`](ReverseGradResult.md) | interface | Result of a reverse-mode automatic differentiation pass. `value` is f(x); `gradient` is ∂L/∂x for cotangent dL/df (ones-like by default). |
| [`setActiveEngine`](setActiveEngine.md) | function | Set the process-wide active TensorEngine. Wraps the engine in a resolved Promise to match the async getActiveEngine contract. |
| [`TensorEngine`](TensorEngine.md) | interface | The compute contract. MathTSEngine implements it. |
| [`toGeometrized`](toGeometrized.md) | function | SI → geometrized (G = c = 1). |
| [`Vec4`](Vec4.md) | type | 4-component coordinate vector [t, r, θ, φ]. |
| [`verifyKillingEquation`](verifyKillingEquation.md) | function | Compute `\|\|∇_μ ξ_ν + ∇_ν ξ_μ\|\|_∞` at point `x`, returning the maximum absolute symmetrized residual over all 16 (μ, ν) pairs. |
| [`verifyKleinGordonPlaneWave`](verifyKleinGordonPlaneWave.md) | function | Closure check for the free Klein-Gordon plane-wave sector (the algebraic analogue of `verifyKillingEquation`'s residual-plus-tolerance patte |

<!-- END GENERATED -->
