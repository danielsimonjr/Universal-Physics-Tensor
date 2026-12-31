[Universal Physics Tensor Reference](../../index.md) / [bridges](index.md) / CatalogIngestionError

# CatalogIngestionError

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** class · **Entry:** `.` · **Source:** [`src/bridges/catalog-adapter.ts:99`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/bridges/catalog-adapter.ts#L99)

**Usage**

```ts
new CatalogIngestionError(report)
```

Thrown by `ingestCatalog` when Rule 1 reports any errors. The caller can inspect `report` for per-entry diagnostics.

## Import

```ts
import { CatalogIngestionError } from 'universal-physics-tensor';
```

## TypeScript Signatures

```ts
class CatalogIngestionError
new CatalogIngestionError(report: CatalogIngestionReport): CatalogIngestionError
```

## Public Members

<a id="member-report"></a>
- `readonly report: CatalogIngestionReport` — *Unverified: no doc comment*
<a id="member-name"></a>
- `name: string` — *Unverified: no doc comment*
<a id="member-message"></a>
- `message: string` — *Unverified: no doc comment*
<a id="member-stack"></a>
- `stack?: string` — *Unverified: no doc comment*
<a id="member-cause"></a>
- `cause?: unknown` — *Unverified: no doc comment*

## See Also

[`CatalogEntryStatus`](CatalogEntryStatus.md) · [`CatalogIngestionReport`](CatalogIngestionReport.md) · [`catalogToCells`](catalogToCells.md) · [`ingestCatalog`](ingestCatalog.md) · [`ingestionReportToFluxReport`](ingestionReportToFluxReport.md) · [`scanCatalog`](scanCatalog.md)

## Reference

- [Public API index](../../../API.md)
- [bridges category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/bridges/catalog-adapter.ts#L99`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/bridges/catalog-adapter.ts#L99)

<!-- END GENERATED -->
