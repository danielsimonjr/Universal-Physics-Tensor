[Universal Physics Tensor Reference](../../index.md) / [bridges](index.md) / CatalogIngestionReport

# CatalogIngestionReport

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/bridges/catalog-adapter.ts:80`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/bridges/catalog-adapter.ts#L80)

**Usage**

```ts
interface CatalogIngestionReport
```

Aggregate report returned by `scanCatalog` / `ingestCatalog`. The diagnostics surface Rule 1 results; `unsubmitted` lists entries that the adapter filtered out before submission (typically `'unknown' → 'unknown'` bridges that would fail the legacy `addBridge` source !== target check).

## Import

```ts
import type { CatalogIngestionReport } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface CatalogIngestionReport
```

## Public Members

<a id="member-entries"></a>
- `readonly entries: readonly CatalogEntryStatus[]` — *Unverified: no doc comment*
<a id="member-errors"></a>
- `readonly errors: readonly FluxDiagnostic[]` — *Unverified: no doc comment*
<a id="member-warnings"></a>
- `readonly warnings: readonly FluxDiagnostic[]` — *Unverified: no doc comment*
<a id="member-info"></a>
- `readonly info: readonly FluxDiagnostic[]` — *Unverified: no doc comment*
<a id="member-unsubmitted"></a>
- `readonly unsubmitted: readonly number[]` — Bridge IDs the adapter filtered out before submission.
<a id="member-skipped"></a>
- `readonly skipped: readonly { readonly bridgeId: number; readonly reason: string; }[]` — Why each unsubmitted id was not placed: the tuple labels that name no `PhysicalScale`.
<a id="member-submitted"></a>
- `readonly submitted: readonly BridgeCell[]` — Cells that PASSED Rule 1 and would be submitted (or were).

## See Also

[`CatalogEntryStatus`](CatalogEntryStatus.md) · [`CatalogIngestionError`](CatalogIngestionError.md) · [`catalogToCells`](catalogToCells.md) · [`ingestCatalog`](ingestCatalog.md) · [`ingestionReportToFluxReport`](ingestionReportToFluxReport.md) · [`scanCatalog`](scanCatalog.md)

## Reference

- [Public API index](../../../API.md)
- [bridges category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/bridges/catalog-adapter.ts#L80`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/bridges/catalog-adapter.ts#L80)

<!-- END GENERATED -->
