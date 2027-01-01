[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / ADJUDICATIONS

# ADJUDICATIONS

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** const · **Entry:** `.` · **Source:** [`src/composition/adjudication.ts:65`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/adjudication.ts#L65)

**Usage**

```ts
ADJUDICATIONS
```

The ledger: the `adjudications` block of `data/bridge-catalog.json`, read once. Append-only by convention; a record is corrected there, never silently removed. A record whose verdict is not one of the four, or whose id is not a slug pair, is a defect in the file and refuses to load.

## Import

```ts
import { ADJUDICATIONS } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
const ADJUDICATIONS: readonly CatalogAdjudication[]
```

## See Also

[`adjudicationFor`](adjudicationFor.md) · [`annotateAdjudications`](annotateAdjudications.md) · [`AnnotatedCandidate`](AnnotatedCandidate.md) · [`candidateId`](candidateId.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/adjudication.ts#L65`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/adjudication.ts#L65)

<!-- END GENERATED -->
