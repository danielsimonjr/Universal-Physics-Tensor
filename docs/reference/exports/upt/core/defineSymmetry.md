[Universal Physics Tensor Reference](../../index.md) / [core](index.md) / defineSymmetry

# defineSymmetry

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/core/regime-registry.ts:268`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/core/regime-registry.ts#L268)

**Usage**

```ts
defineSymmetry(spec)
```

Register a regime on the `'symmetry'` axis.

## Import

```ts
import { defineSymmetry } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
function defineSymmetry(spec: Omit<RegimeSpec<"symmetry">, "axis">): RegimeValueBase
```

## See Also

[`attachRegimesToCell`](attachRegimesToCell.md) · [`AxisConvenience`](AxisConvenience.md) · [`defineDimension`](defineDimension.md) · [`defineForce`](defineForce.md) · [`defineInformation`](defineInformation.md) · [`defineRegime`](defineRegime.md)

## Reference

- [Public API index](../../../API.md)
- [core category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/core/regime-registry.ts#L268`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/core/regime-registry.ts#L268)

<!-- END GENERATED -->
