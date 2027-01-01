[Universal Physics Tensor Reference](../../index.md) / [diff](index.md) / astDifferentiableBridgeIds

# astDifferentiableBridgeIds

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/diff/bridge-ast-gradient.ts:225`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/diff/bridge-ast-gradient.ts#L225)

**Usage**

```ts
astDifferentiableBridgeIds()
```

The catalog bridge ids whose encoded RHS lies entirely in the differentiable scalar grammar. `bridgeGradientASTById` differentiates each of them exactly with respect to any variable that is not in an exponent; a variable in an exponent is refused (`checkExponents`). Bridges encoded with tensor, integral or curvature nodes (or whose physics is hidden behind a typed-stub symbol) are excluded from EXACT differentiation (a stub still differentiates w.r.t. the stub symbol, but not the physics inside it). Returned sorted ascending.

## Import

```ts
import { astDifferentiableBridgeIds } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
function astDifferentiableBridgeIds(): number[]
```

## See Also

[`ASTGradientResult`](ASTGradientResult.md) · [`bridgeGradientAST`](bridgeGradientAST.md) · [`bridgeGradientASTById`](bridgeGradientASTById.md) · [`BridgeDiffSpec`](BridgeDiffSpec.md) · [`bridgeGradientNumerical`](bridgeGradientNumerical.md) · [`BridgeNumericalGradientResult`](BridgeNumericalGradientResult.md)

## Reference

- [Public API index](../../../API.md)
- [diff category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/diff/bridge-ast-gradient.ts#L225`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/diff/bridge-ast-gradient.ts#L225)

<!-- END GENERATED -->
