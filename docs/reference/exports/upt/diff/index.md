[Universal Physics Tensor Reference](../../index.md) / diff

# diff

<!-- BEGIN GENERATED (api-docs-gen) -->

16 public exports in category **diff**.

| Export | Kind | Description |
| --- | --- | --- |
| [`astDifferentiableBridgeIds`](astDifferentiableBridgeIds.md) | function | The catalog bridge ids whose encoded RHS lies entirely in the differentiable scalar grammar. `bridgeGradientASTById` differentiates each of  |
| [`ASTGradientResult`](ASTGradientResult.md) | interface | Result of {@link bridgeGradientAST}: the bridge's scalar `value` at the supplied point and the exact `gradient` d(value)/d(varName). |
| [`BridgeDiffSpec`](BridgeDiffSpec.md) | interface | Specification of a differentiable bridge: which parameters can vary, in what order the gradient reports them, the fixed inputs, and the brid |
| [`bridgeGradientAST`](bridgeGradientAST.md) | function | Differentiate a scalar bridge RHS AST with respect to one symbol through MathTS `compileScalarGradient`. Every symbol other than `varName` i |
| [`bridgeGradientASTById`](bridgeGradientASTById.md) | function | Convenience wrapper around {@link bridgeGradientAST} that looks the RHS AST up by catalog bridge id. `bridgeId` accepts a number, `'42'`, or |
| [`bridgeGradientNumerical`](bridgeGradientNumerical.md) | function | Gradient of a bridge evaluator by **central finite differences** — the way to differentiate the catalog's plain-JS closed forms without rewr |
| [`BridgeNumericalGradientResult`](BridgeNumericalGradientResult.md) | interface | Result of {@link bridgeGradientNumerical}: the bridge's scalar `value` at the supplied point, plus the `gradient` of partial derivatives key |
| [`DECOHERENCE_RATE_DIFF`](DECOHERENCE_RATE_DIFF.md) | const | Decoherence rate. Differentiable in the rate and the two couplings. |
| [`DecoherenceInput`](DecoherenceInput.md) | interface | Inputs of {@link DECOHERENCE_RATE_DIFF}: the rate and the two couplings. |
| [`DIFFERENTIABLE_RELATIONS`](DIFFERENTIABLE_RELATIONS.md) | const | Catalog relations this module differentiates. |
| [`HAWKING_TEMPERATURE_DIFF`](HAWKING_TEMPERATURE_DIFF.md) | const | Hawking temperature. Differentiable in mass. |
| [`HawkingInput`](HawkingInput.md) | interface | Inputs of {@link HAWKING_TEMPERATURE_DIFF}: the mass. |
| [`PERIHELION_ADVANCE_DIFF`](PERIHELION_ADVANCE_DIFF.md) | const | Perihelion advance in radians per orbit. |
| [`PerihelionInput`](PerihelionInput.md) | interface | Inputs of {@link PERIHELION_ADVANCE_DIFF}: mass, semi-major axis, eccentricity, optional period. |
| [`SHAPIRO_DELAY_DIFF`](SHAPIRO_DELAY_DIFF.md) | const | Shapiro delay. Differentiable in mass and the two radii. |
| [`ShapiroInput`](ShapiroInput.md) | interface | Inputs of {@link SHAPIRO_DELAY_DIFF}: the mass and the two radii. |

<!-- END GENERATED -->
