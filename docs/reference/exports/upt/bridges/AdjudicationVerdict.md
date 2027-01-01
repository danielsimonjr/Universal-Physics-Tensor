[Universal Physics Tensor Reference](../../index.md) / [bridges](index.md) / AdjudicationVerdict

# AdjudicationVerdict

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** type · **Entry:** `.` · **Source:** [`src/bridges/catalog-types.ts:218`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/bridges/catalog-types.ts#L218)

**Usage**

```ts
type AdjudicationVerdict
```

A recorded human verdict on an identification hypothesis `a ≟ b`.

## Import

```ts
import type { AdjudicationVerdict } from 'universal-physics-tensor';
```

## Details

- `genuine`  — real physics AND a new link (nothing recorded qualifies yet).
- `entailed` — real physics already carried by the L-layer; not a new link.
- `decoy`    — dimensional coincidence / no mechanism, including trivial and definitional identifications.
- `deferred` — reviewed and consciously parked (not the same as absent, which means never reviewed).

### TypeScript signatures

```ts
type AdjudicationVerdict = 'genuine' | 'decoy' | 'entailed' | 'deferred';
```

## See Also

[`CatalogAdjudication`](CatalogAdjudication.md) · [`CatalogEvaluatorOutput`](CatalogEvaluatorOutput.md) · [`adjudicateBridgeEntry`](adjudicateBridgeEntry.md) · [`adjudicateCatalog`](adjudicateCatalog.md) · [`BRIDGE_EQUATIONS`](BRIDGE_EQUATIONS.md) · [`BridgeEquationEntry`](BridgeEquationEntry.md)

## Reference

- [Public API index](../../../API.md)
- [bridges category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/bridges/catalog-types.ts#L218`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/bridges/catalog-types.ts#L218)

<!-- END GENERATED -->
