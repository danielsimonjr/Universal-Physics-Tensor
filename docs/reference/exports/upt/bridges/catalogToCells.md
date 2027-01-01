[Universal Physics Tensor Reference](../../index.md) / [bridges](index.md) / catalogToCells

# catalogToCells

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/bridges/catalog-adapter.ts:172`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/bridges/catalog-adapter.ts#L172)

**Usage**

```ts
catalogToCells(entries)
```

Pure mapper from `BridgeEquationEntry` to `BridgeCell`. Filters out entries whose `bridges: [from, to]` collapses to an identical source/target (typically `['unknown', 'unknown']`) — those would fail the legacy `addBridge` validation. The filtering decision is surfaced via the `unsubmitted` array in `CatalogIngestionReport`.

## Import

```ts
import { catalogToCells } from 'universal-physics-tensor';
```

## TypeScript Signatures

```ts
function catalogToCells(entries: ReadonlyArray<BridgeEquationEntry>): ReadonlyArray<BridgeCell>
```

## See Also

[`CatalogEntryStatus`](CatalogEntryStatus.md) · [`CatalogIngestionError`](CatalogIngestionError.md) · [`CatalogIngestionReport`](CatalogIngestionReport.md) · [`ingestCatalog`](ingestCatalog.md) · [`ingestionReportToFluxReport`](ingestionReportToFluxReport.md) · [`scanCatalog`](scanCatalog.md)

## Reference

- [Public API index](../../../API.md)
- [bridges category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/bridges/catalog-adapter.ts#L172`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/bridges/catalog-adapter.ts#L172)

<!-- END GENERATED -->
