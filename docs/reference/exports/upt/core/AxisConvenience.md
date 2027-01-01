[Universal Physics Tensor Reference](../../index.md) / [core](index.md) / AxisConvenience

# AxisConvenience

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** type · **Entry:** `.` · **Source:** [`src/core/regime-registry.ts:255`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/core/regime-registry.ts#L255)

**Usage**

```ts
type AxisConvenience
```

The shape of the per-axis `define*` helpers: a RegimeSpec with the axis already fixed, returning the registered value.

## Import

```ts
import type { AxisConvenience } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
type AxisConvenience<Axis extends AxisName> = (
  spec: Omit<RegimeSpec<Axis>, 'axis'>,
) => RegimeValueBase;
```

## See Also

[`attachRegimesToCell`](attachRegimesToCell.md) · [`defineDimension`](defineDimension.md) · [`defineForce`](defineForce.md) · [`defineInformation`](defineInformation.md) · [`defineRegime`](defineRegime.md) · [`defineScale`](defineScale.md)

## Reference

- [Public API index](../../../API.md)
- [core category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/core/regime-registry.ts#L255`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/core/regime-registry.ts#L255)

<!-- END GENERATED -->
