[Universal Physics Tensor Reference](../../index.md) / [bridges](index.md) / CatalogAdjudication

# CatalogAdjudication

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/bridges/catalog-types.ts:221`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/bridges/catalog-types.ts#L221)

**Usage**

```ts
interface CatalogAdjudication
```

One record of the adjudication ledger in `data/bridge-catalog.json`.

## Import

```ts
import type { CatalogAdjudication } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface CatalogAdjudication
```

## Public Members

<a id="member-id"></a>
- `readonly id: string` — `candidateId(a, b)` of the identification: the two slugs in sorted order, joined by `~`.
<a id="member-verdict"></a>
- `readonly verdict: AdjudicationVerdict` — *Unverified: no doc comment*
<a id="member-grounds"></a>
- `readonly grounds: string` — Why, condensed from the adjudication document; never machine-generated.
<a id="member-source"></a>
- `readonly source: string` — Repo-relative path of the adjudication document.
<a id="member-date"></a>
- `readonly date: string` — ISO date the verdict was recorded.

## See Also

[`AdjudicationVerdict`](AdjudicationVerdict.md) · [`CatalogEvaluatorOutput`](CatalogEvaluatorOutput.md) · [`adjudicateBridgeEntry`](adjudicateBridgeEntry.md) · [`adjudicateCatalog`](adjudicateCatalog.md) · [`BRIDGE_EQUATIONS`](BRIDGE_EQUATIONS.md) · [`BridgeEquationEntry`](BridgeEquationEntry.md)

## Reference

- [Public API index](../../../API.md)
- [bridges category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/bridges/catalog-types.ts#L221`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/bridges/catalog-types.ts#L221)

<!-- END GENERATED -->
