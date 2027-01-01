[Universal Physics Tensor Reference](../../index.md) / [diff](index.md) / BridgeNumericalGradientResult

# BridgeNumericalGradientResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/diff/bridge-gradient.ts:69`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/diff/bridge-gradient.ts#L69)

**Usage**

```ts
interface BridgeNumericalGradientResult
```

Result of bridgeGradientNumerical: the bridge's scalar `value` at the supplied point, plus the `gradient` of partial derivatives keyed by `paramName` (insertion follows `spec.paramNames` order).

## Import

```ts
import type { BridgeNumericalGradientResult } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface BridgeNumericalGradientResult
```

## Public Members

<a id="member-value"></a>
- `readonly value: number` — *Unverified: no doc comment*
<a id="member-gradient"></a>
- `readonly gradient: Readonly<Record<string, number>>` — *Unverified: no doc comment*

## See Also

[`BridgeDiffSpec`](BridgeDiffSpec.md) · [`bridgeGradientNumerical`](bridgeGradientNumerical.md) · [`astDifferentiableBridgeIds`](astDifferentiableBridgeIds.md) · [`ASTGradientResult`](ASTGradientResult.md) · [`bridgeGradientAST`](bridgeGradientAST.md) · [`bridgeGradientASTById`](bridgeGradientASTById.md)

## Reference

- [Public API index](../../../API.md)
- [diff category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/diff/bridge-gradient.ts#L69`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/diff/bridge-gradient.ts#L69)

<!-- END GENERATED -->
