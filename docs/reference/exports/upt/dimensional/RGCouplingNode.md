[Universal Physics Tensor Reference](../../index.md) / [dimensional](index.md) / RGCouplingNode

# RGCouplingNode

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/dimensional/rg-flow.ts:66`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/rg-flow.ts#L66)

**Usage**

```ts
interface RGCouplingNode
```

AST node for a single dimensionless RG coupling (e.g. `g`, `λ`).

## Import

```ts
import type { RGCouplingNode } from 'universal-physics-tensor';
```

## Details

- By RG-discipline every coupling appearing in a β-function expression is dimensionless: physical dimensionful couplings `G_n` are made dimensionless via the RG scale `k` (e.g. `g = G·k²`, `λ = Λ/k²`). The `dim` field is therefore hardcoded to `DIMENSIONLESS`; it is exposed for type-system symmetry with `{ kind: 'symbol' }` so a future ExprNode-union integration is mechanical.

### TypeScript signatures

```ts
interface RGCouplingNode
```

## Public Members

<a id="member-kind"></a>
- `readonly kind: "rg-coupling"` — *Unverified: no doc comment*
<a id="member-name"></a>
- `readonly name: string` — Coupling name, e.g. `'g'`, `'lambda'`. Non-empty.
<a id="member-dim"></a>
- `readonly dim: Dimension` — Always `DIMENSIONLESS` — RG-discipline invariant.

## See Also

[`BetaFunctionNode`](BetaFunctionNode.md) · [`BetaFunctionValidationResult`](BetaFunctionValidationResult.md) · [`rgCoupling`](rgCoupling.md) · [`validateBetaFunction`](validateBetaFunction.md) · [`validateRGCoupling`](validateRGCoupling.md)

## Reference

- [Public API index](../../../API.md)
- [dimensional category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/dimensional/rg-flow.ts#L66`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/rg-flow.ts#L66)

<!-- END GENERATED -->
