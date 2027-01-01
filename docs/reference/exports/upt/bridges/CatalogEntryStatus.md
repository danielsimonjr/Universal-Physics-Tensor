[Universal Physics Tensor Reference](../../index.md) / [bridges](index.md) / CatalogEntryStatus

# CatalogEntryStatus

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/bridges/catalog-adapter.ts:59`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/bridges/catalog-adapter.ts#L59)

**Usage**

```ts
interface CatalogEntryStatus
```

Per-entry summary of the catalog ingestion attempt.

## Import

```ts
import type { CatalogEntryStatus } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface CatalogEntryStatus
```

## Public Members

<a id="member-bridgeid"></a>
- `readonly bridgeId: number` — *Unverified: no doc comment*
<a id="member-name"></a>
- `readonly name: string` — *Unverified: no doc comment*
<a id="member-submitted"></a>
- `readonly submitted: boolean` — True iff the entry would be (or was) submitted to `addCell`.
<a id="member-diagnostic"></a>
- `readonly diagnostic?: FluxDiagnostic` — Diagnostics from Rule 1 (dimensional consistency) for this entry. `undefined` means the entry passed Rule 1 cleanly.

## See Also

[`CatalogIngestionError`](CatalogIngestionError.md) · [`CatalogIngestionReport`](CatalogIngestionReport.md) · [`catalogToCells`](catalogToCells.md) · [`ingestCatalog`](ingestCatalog.md) · [`ingestionReportToFluxReport`](ingestionReportToFluxReport.md) · [`scanCatalog`](scanCatalog.md)

## Reference

- [Public API index](../../../API.md)
- [bridges category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/bridges/catalog-adapter.ts#L59`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/bridges/catalog-adapter.ts#L59)

<!-- END GENERATED -->
