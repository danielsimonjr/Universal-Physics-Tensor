[Universal Physics Tensor Reference](../../index.md) / [diff](index.md) / bridgeGradientAST

# bridgeGradientAST

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/diff/bridge-ast-gradient.ts:134`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/diff/bridge-ast-gradient.ts#L134)

**Usage**

```ts
bridgeGradientAST(rhs, varName, bindings)
```

Differentiate a scalar bridge RHS AST with respect to one symbol through MathTS `compileScalarGradient`. Every symbol other than `varName` is resolved to a constant (caller `bindings`, then NAMED_CONSTANTS, then numeric literal); the `bindings` must contain `varName` (its value sets the point of evaluation).

## Import

```ts
import { bridgeGradientAST } from 'universal-physics-tensor';
```

## Details

- **Throws:** TypeError when `varName` is not bound, a symbol cannot be resolved, `varName` appears in an exponent, or a node kind is outside the scalar grammar.

### TypeScript signatures

```ts
function bridgeGradientAST(rhs: ExprNode, varName: string, bindings: Record<string, number>): ASTGradientResult
```

## See Also

[`astDifferentiableBridgeIds`](astDifferentiableBridgeIds.md) · [`ASTGradientResult`](ASTGradientResult.md) · [`bridgeGradientASTById`](bridgeGradientASTById.md) · [`BridgeDiffSpec`](BridgeDiffSpec.md) · [`bridgeGradientNumerical`](bridgeGradientNumerical.md) · [`BridgeNumericalGradientResult`](BridgeNumericalGradientResult.md)

## Reference

- [Public API index](../../../API.md)
- [diff category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/diff/bridge-ast-gradient.ts#L134`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/diff/bridge-ast-gradient.ts#L134)

<!-- END GENERATED -->
