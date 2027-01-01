[Universal Physics Tensor Reference](../../index.md) / [diff](index.md) / bridgeGradientASTById

# bridgeGradientASTById

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/diff/bridge-ast-gradient.ts:186`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/diff/bridge-ast-gradient.ts#L186)

**Usage**

```ts
bridgeGradientASTById(bridgeId, varName, bindings)
```

Convenience wrapper around {@link bridgeGradientAST} that looks the RHS AST up by catalog bridge id. `bridgeId` accepts a number, `'42'`, or `'BE-42'`.

## Import

```ts
import { bridgeGradientASTById } from 'universal-physics-tensor';
```

## Details

- Throws if the id has no encoded RHS in {@link BRIDGE_RHS_BY_ID} (e.g. BE-51/52, which are closed-form evaluators without an AST). If the bridge's RHS is not in the differentiable scalar grammar (a tensor, integral or curvature encoding), the delegated `bridgeGradientAST` throws the "unsupported node kind" error — use {@link astDifferentiableBridgeIds} to discover which ids are AD-eligible.

## TypeScript Signatures

```ts
function bridgeGradientASTById(bridgeId: number | string, varName: string, bindings: Record<string, number>): ASTGradientResult
```

## See Also

[`astDifferentiableBridgeIds`](astDifferentiableBridgeIds.md) · [`ASTGradientResult`](ASTGradientResult.md) · [`bridgeGradientAST`](bridgeGradientAST.md) · [`BridgeDiffSpec`](BridgeDiffSpec.md) · [`bridgeGradientNumerical`](bridgeGradientNumerical.md) · [`BridgeNumericalGradientResult`](BridgeNumericalGradientResult.md)

## Reference

- [Public API index](../../../API.md)
- [diff category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/diff/bridge-ast-gradient.ts#L186`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/diff/bridge-ast-gradient.ts#L186)

<!-- END GENERATED -->
