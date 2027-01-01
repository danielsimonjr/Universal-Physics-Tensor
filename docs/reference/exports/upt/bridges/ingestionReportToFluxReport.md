[Universal Physics Tensor Reference](../../index.md) / [bridges](index.md) / ingestionReportToFluxReport

# ingestionReportToFluxReport

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/bridges/catalog-adapter.ts:378`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/bridges/catalog-adapter.ts#L378)

**Usage**

```ts
ingestionReportToFluxReport(report)
```

Bridge-level FluxReport summary, derived from a `CatalogIngestionReport`. Used by consumers that want the flux-rule report shape rather than the catalog-specific report.

## Import

```ts
import { ingestionReportToFluxReport } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
function ingestionReportToFluxReport(report: CatalogIngestionReport): FluxReport
```

## See Also

[`CatalogEntryStatus`](CatalogEntryStatus.md) · [`CatalogIngestionError`](CatalogIngestionError.md) · [`CatalogIngestionReport`](CatalogIngestionReport.md) · [`catalogToCells`](catalogToCells.md) · [`ingestCatalog`](ingestCatalog.md) · [`scanCatalog`](scanCatalog.md)

## Reference

- [Public API index](../../../API.md)
- [bridges category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/bridges/catalog-adapter.ts#L378`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/bridges/catalog-adapter.ts#L378)

<!-- END GENERATED -->
