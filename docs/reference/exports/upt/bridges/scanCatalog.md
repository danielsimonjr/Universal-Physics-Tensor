[Universal Physics Tensor Reference](../../index.md) / [bridges](index.md) / scanCatalog

# scanCatalog

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/bridges/catalog-adapter.ts:299`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/bridges/catalog-adapter.ts#L299)

**Usage**

```ts
scanCatalog(entries)
```

Best-effort catalog scan: builds candidates, runs Rule 1 per entry, returns a `CatalogIngestionReport`. Does NOT mutate any tensor and does NOT throw.

## Import

```ts
import { scanCatalog } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
function scanCatalog(entries: ReadonlyArray<BridgeEquationEntry>): CatalogIngestionReport
```

## See Also

[`CatalogEntryStatus`](CatalogEntryStatus.md) · [`CatalogIngestionError`](CatalogIngestionError.md) · [`CatalogIngestionReport`](CatalogIngestionReport.md) · [`catalogToCells`](catalogToCells.md) · [`ingestCatalog`](ingestCatalog.md) · [`ingestionReportToFluxReport`](ingestionReportToFluxReport.md)

## Reference

- [Public API index](../../../API.md)
- [bridges category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/bridges/catalog-adapter.ts#L299`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/bridges/catalog-adapter.ts#L299)

<!-- END GENERATED -->
