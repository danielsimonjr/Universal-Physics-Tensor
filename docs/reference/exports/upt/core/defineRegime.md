[Universal Physics Tensor Reference](../../index.md) / [core](index.md) / defineRegime

# defineRegime

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/core/regime-registry.ts:138`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/core/regime-registry.ts#L138)

**Usage**

```ts
defineRegime(spec)
```

Register a regime under its `(axis, tag)` coordinate. Idempotent for identical re-registrations; throws `RegimeCollisionError` for the same `(axis, tag)` with different content.

## Import

```ts
import { defineRegime } from 'universal-physics-tensor';
```

## Details

- Returns the canonicalized `RegimeValueBase` (with `provenance.registeredAt` filled in if omitted).

### TypeScript signatures

```ts
function defineRegime<Axis extends AxisName>(spec: RegimeSpec<Axis>): RegimeValueBase
```

## See Also

[`attachRegimesToCell`](attachRegimesToCell.md) · [`AxisConvenience`](AxisConvenience.md) · [`defineDimension`](defineDimension.md) · [`defineForce`](defineForce.md) · [`defineInformation`](defineInformation.md) · [`defineScale`](defineScale.md)

## Reference

- [Public API index](../../../API.md)
- [core category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/core/regime-registry.ts#L138`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/core/regime-registry.ts#L138)

<!-- END GENERATED -->
