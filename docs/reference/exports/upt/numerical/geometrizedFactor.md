[Universal Physics Tensor Reference](../../index.md) / [numerical](index.md) / geometrizedFactor

# geometrizedFactor

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/numerical/geometrized.ts:53`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/numerical/geometrized.ts#L53)

**Usage**

```ts
geometrizedFactor(dim)
```

The single SI→geometrized conversion factor for `dim`: `G^M · c^(T − 2M)` (only the mass and time exponents enter). Shared by `toGeometrized` / `fromGeometrized` so the round-trip is a clean inverse. A nonzero I/Θ/N/J exponent throws `NonGeometrizableDimensionError` BEFORE any factor is computed.

## Import

```ts
import { geometrizedFactor } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
function geometrizedFactor(dim: Dimension): number
```

## See Also

[`fromGeometrized`](fromGeometrized.md) · [`NonGeometrizableDimensionError`](NonGeometrizableDimensionError.md) · [`toGeometrized`](toGeometrized.md) · [`bianchiResidual`](bianchiResidual.md) · [`checkKillingEquation`](checkKillingEquation.md) · [`ChristoffelAccess`](ChristoffelAccess.md)

## Reference

- [Public API index](../../../API.md)
- [numerical category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/numerical/geometrized.ts#L53`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/numerical/geometrized.ts#L53)

<!-- END GENERATED -->
