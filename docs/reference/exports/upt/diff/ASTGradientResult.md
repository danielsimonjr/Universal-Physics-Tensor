[Universal Physics Tensor Reference](../../index.md) / [diff](index.md) / ASTGradientResult

# ASTGradientResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/diff/bridge-ast-gradient.ts:40`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/diff/bridge-ast-gradient.ts#L40)

**Usage**

```ts
interface ASTGradientResult
```

Result of bridgeGradientAST: the bridge's scalar `value` at the supplied point and the exact `gradient` d(value)/d(varName).

## Import

```ts
import type { ASTGradientResult } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface ASTGradientResult
```

## Public Members

<a id="member-value"></a>
- `readonly value: number` — *Unverified: no doc comment*
<a id="member-gradient"></a>
- `readonly gradient: number` — *Unverified: no doc comment*

## See Also

[`astDifferentiableBridgeIds`](astDifferentiableBridgeIds.md) · [`bridgeGradientAST`](bridgeGradientAST.md) · [`bridgeGradientASTById`](bridgeGradientASTById.md) · [`BridgeDiffSpec`](BridgeDiffSpec.md) · [`bridgeGradientNumerical`](bridgeGradientNumerical.md) · [`BridgeNumericalGradientResult`](BridgeNumericalGradientResult.md)

## Reference

- [Public API index](../../../API.md)
- [diff category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/diff/bridge-ast-gradient.ts#L40`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/diff/bridge-ast-gradient.ts#L40)

<!-- END GENERATED -->
