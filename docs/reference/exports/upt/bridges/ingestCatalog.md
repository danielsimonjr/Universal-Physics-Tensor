[Universal Physics Tensor Reference](../../index.md) / [bridges](index.md) / ingestCatalog

# ingestCatalog

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/bridges/catalog-adapter.ts:357`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/bridges/catalog-adapter.ts#L357)

**Usage**

```ts
ingestCatalog(tensor, entries)
```

Strict catalog ingestion: two-pass collect-then-commit per Decision #11. If Rule 1 reports any errors, throws `CatalogIngestionError(report)` and the tensor is untouched. Otherwise calls `tensor.addCell` for each filterable candidate.

## Import

```ts
import { ingestCatalog } from 'universal-physics-tensor';
```

## TypeScript Signatures

```ts
function ingestCatalog(tensor: UniversalTensor, entries: ReadonlyArray<BridgeEquationEntry>): CatalogIngestionReport
```

## See Also

[`CatalogEntryStatus`](CatalogEntryStatus.md) · [`CatalogIngestionError`](CatalogIngestionError.md) · [`CatalogIngestionReport`](CatalogIngestionReport.md) · [`catalogToCells`](catalogToCells.md) · [`ingestionReportToFluxReport`](ingestionReportToFluxReport.md) · [`scanCatalog`](scanCatalog.md)

## Reference

- [Public API index](../../../API.md)
- [bridges category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/bridges/catalog-adapter.ts#L357`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/bridges/catalog-adapter.ts#L357)

<!-- END GENERATED -->
