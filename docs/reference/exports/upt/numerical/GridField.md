[Universal Physics Tensor Reference](../../index.md) / [numerical](index.md) / GridField

# GridField

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/numerical/types.ts:21`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/numerical/types.ts#L21)

**Usage**

```ts
interface GridField
```

A sampled field on a regular grid — part of the public `NumericalInputs` contract (`NumericalInputs.grids`), consumed by the 'grid' numericalForm finite-difference path. Defined here in the leaf types module (it only needs `NestedArray`); re-exported from `./grid-field.js` for backward compatibility, which keeps this module a dependency leaf (no `types ↔ grid-field` cycle).

## Import

```ts
import type { GridField } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface GridField
```

## Public Members

<a id="member-shape"></a>
- `readonly shape: readonly number[]` — Per-axis sample count, e.g. [64, 64, 64].
<a id="member-spacing"></a>
- `readonly spacing: readonly number[]` — Per-axis physical spacing Δx for the finite-difference stencil.
<a id="member-data"></a>
- `readonly data: NestedArray` — Sampled field values as a nested array of `shape`.
<a id="member-boundary"></a>
- `readonly boundary: "clamp" | "periodic"` — Stencil boundary policy. v0.3.5 ships 'clamp' and 'periodic'.

## See Also

[`NestedArray`](NestedArray.md) · [`NumericalInputs`](NumericalInputs.md) · [`bianchiResidual`](bianchiResidual.md) · [`checkKillingEquation`](checkKillingEquation.md) · [`ChristoffelAccess`](ChristoffelAccess.md) · [`ChristoffelAtFn`](ChristoffelAtFn.md)

## Reference

- [Public API index](../../../API.md)
- [numerical category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/numerical/types.ts#L21`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/numerical/types.ts#L21)

<!-- END GENERATED -->
