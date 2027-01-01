[Universal Physics Tensor Reference](../../index.md) / [core](index.md) / defineForce

# defineForce

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/core/regime-registry.ts:264`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/core/regime-registry.ts#L264)

**Usage**

```ts
defineForce(spec)
```

Register a regime on the `'force'` axis.

## Import

```ts
import { defineForce } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
function defineForce(spec: Omit<RegimeSpec<"force">, "axis">): RegimeValueBase
```

## See Also

[`attachRegimesToCell`](attachRegimesToCell.md) · [`AxisConvenience`](AxisConvenience.md) · [`defineDimension`](defineDimension.md) · [`defineInformation`](defineInformation.md) · [`defineRegime`](defineRegime.md) · [`defineScale`](defineScale.md)

## Reference

- [Public API index](../../../API.md)
- [core category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/core/regime-registry.ts#L264`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/core/regime-registry.ts#L264)

<!-- END GENERATED -->
