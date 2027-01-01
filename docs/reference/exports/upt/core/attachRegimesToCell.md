[Universal Physics Tensor Reference](../../index.md) / [core](index.md) / attachRegimesToCell

# attachRegimesToCell

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/core/regime-registry.ts:218`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/core/regime-registry.ts#L218)

**Usage**

```ts
attachRegimesToCell(cellId, regimes)
```

Attach regime values to a cell by its `id`. Per P5 Adam-M1 resolution, regimes ride on a sibling registry rather than as a `BridgeCell.regimes?` field — this preserves the P3 surface contract (no new `BridgeCell` fields) and avoids the `cellToBridge` adapter round-trip.

## Import

```ts
import { attachRegimesToCell } from 'universal-physics-tensor';
```

## Details

- Idempotent (same id + same regime set is a no-op).

### TypeScript signatures

```ts
function attachRegimesToCell(cellId: string, regimes: ReadonlyArray<RegimeValueBase>): void
```

## See Also

[`AxisConvenience`](AxisConvenience.md) · [`defineDimension`](defineDimension.md) · [`defineForce`](defineForce.md) · [`defineInformation`](defineInformation.md) · [`defineRegime`](defineRegime.md) · [`defineScale`](defineScale.md)

## Reference

- [Public API index](../../../API.md)
- [core category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/core/regime-registry.ts#L218`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/core/regime-registry.ts#L218)

<!-- END GENERATED -->
