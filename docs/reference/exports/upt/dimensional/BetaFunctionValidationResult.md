[Universal Physics Tensor Reference](../../index.md) / [dimensional](index.md) / BetaFunctionValidationResult

# BetaFunctionValidationResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/dimensional/rg-flow.ts:162`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/rg-flow.ts#L162)

**Usage**

```ts
interface BetaFunctionValidationResult
```

Result of validating a `BetaFunctionNode`.

## Import

```ts
import type { BetaFunctionValidationResult } from 'universal-physics-tensor';
```

## Details

- `dim` is always `DIMENSIONLESS` (a β-function of dimensionless couplings is itself dimensionless: `β = k ∂_k g` with both `g` and `k ∂_k log(k)` dimensionless). `targetName` is the validated target coupling label, useful for downstream RG-flow assembly.

### TypeScript signatures

```ts
interface BetaFunctionValidationResult
```

## Public Members

<a id="member-dim"></a>
- `readonly dim: Dimension` — *Unverified: no doc comment*
<a id="member-targetname"></a>
- `readonly targetName: string` — *Unverified: no doc comment*

## See Also

[`BetaFunctionNode`](BetaFunctionNode.md) · [`rgCoupling`](rgCoupling.md) · [`RGCouplingNode`](RGCouplingNode.md) · [`validateBetaFunction`](validateBetaFunction.md) · [`validateRGCoupling`](validateRGCoupling.md)

## Reference

- [Public API index](../../../API.md)
- [dimensional category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/dimensional/rg-flow.ts#L162`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/rg-flow.ts#L162)

<!-- END GENERATED -->
