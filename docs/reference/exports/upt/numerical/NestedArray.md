[Universal Physics Tensor Reference](../../index.md) / [numerical](index.md) / NestedArray

# NestedArray

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** type · **Entry:** `.` · **Source:** [`src/numerical/types.ts:11`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/numerical/types.ts#L11)

**Usage**

```ts
type NestedArray
```

A scalar, arbitrarily nested arrays of scalars, or a flat `Float64Array` of components in row-major order.

## Import

```ts
import type { NestedArray } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
type NestedArray = number | NestedArray[] | Float64Array;
```

## See Also

[`GridField`](GridField.md) · [`NumericalInputs`](NumericalInputs.md) · [`bianchiResidual`](bianchiResidual.md) · [`checkKillingEquation`](checkKillingEquation.md) · [`ChristoffelAccess`](ChristoffelAccess.md) · [`ChristoffelAtFn`](ChristoffelAtFn.md)

## Reference

- [Public API index](../../../API.md)
- [numerical category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/numerical/types.ts#L11`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/numerical/types.ts#L11)

<!-- END GENERATED -->
