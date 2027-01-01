[Universal Physics Tensor Reference](../../index.md) / [core](index.md) / Cell

# Cell

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** type · **Entry:** `.` · **Source:** [`src/core/cell.ts:142`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/core/cell.ts#L142)

**Usage**

```ts
type Cell
```

The disjoint union of all `Cell` variants. Consumers narrow via `switch (cell.kind)` with an exhaustive `_exhaustive: never` arm.

## Import

```ts
import type { Cell } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
type Cell = LawCell | BridgeCell | EmergenceCell;
```

## See Also

[`BridgeCell`](BridgeCell.md) · [`CellBase`](CellBase.md) · [`CellConfidence`](CellConfidence.md) · [`EmergenceCell`](EmergenceCell.md) · [`LawCell`](LawCell.md)

## Reference

- [Public API index](../../../API.md)
- [core category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/core/cell.ts#L142`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/core/cell.ts#L142)

<!-- END GENERATED -->
