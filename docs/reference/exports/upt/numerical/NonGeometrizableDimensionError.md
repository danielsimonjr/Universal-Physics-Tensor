[Universal Physics Tensor Reference](../../index.md) / [numerical](index.md) / NonGeometrizableDimensionError

# NonGeometrizableDimensionError

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** class · **Entry:** `.` · **Source:** [`src/numerical/geometrized.ts:37`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/numerical/geometrized.ts#L37)

**Usage**

```ts
new NonGeometrizableDimensionError(message)
```

A dimension carries a non-c/G base (I/Θ/N/J ≠ 0) and cannot be geometrized by c and G alone (k_B / ε₀ extensions are out of scope for this increment).

## Import

```ts
import { NonGeometrizableDimensionError } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
class NonGeometrizableDimensionError
new NonGeometrizableDimensionError(message: string): NonGeometrizableDimensionError
```

## See Also

[`fromGeometrized`](fromGeometrized.md) · [`geometrizedFactor`](geometrizedFactor.md) · [`toGeometrized`](toGeometrized.md) · [`bianchiResidual`](bianchiResidual.md) · [`checkKillingEquation`](checkKillingEquation.md) · [`ChristoffelAccess`](ChristoffelAccess.md)

## Reference

- [Public API index](../../../API.md)
- [numerical category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/numerical/geometrized.ts#L37`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/numerical/geometrized.ts#L37)

<!-- END GENERATED -->
