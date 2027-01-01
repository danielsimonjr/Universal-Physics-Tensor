[Universal Physics Tensor Reference](../../index.md) / [core](index.md) / defineDimension

# defineDimension

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/core/regime-registry.ts:276`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/core/regime-registry.ts#L276)

**Usage**

```ts
defineDimension(spec)
```

Register a regime on the `'dimension'` axis.

## Import

```ts
import { defineDimension } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
function defineDimension(spec: Omit<RegimeSpec<"dimension">, "axis">): RegimeValueBase
```

## See Also

[`attachRegimesToCell`](attachRegimesToCell.md) · [`AxisConvenience`](AxisConvenience.md) · [`defineForce`](defineForce.md) · [`defineInformation`](defineInformation.md) · [`defineRegime`](defineRegime.md) · [`defineScale`](defineScale.md)

## Reference

- [Public API index](../../../API.md)
- [core category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/core/regime-registry.ts#L276`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/core/regime-registry.ts#L276)

<!-- END GENERATED -->
