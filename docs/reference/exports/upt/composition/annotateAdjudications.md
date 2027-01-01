[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / annotateAdjudications

# annotateAdjudications

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/composition/adjudication.ts:112`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/adjudication.ts#L112)

**Usage**

```ts
annotateAdjudications(candidates)
```

Attach each candidate's recorded verdict, if any. A pure map: preserves order and length, and leaves candidates without a ledger entry untouched (no `adjudication` key added).

## Import

```ts
import { annotateAdjudications } from 'universal-physics-tensor';
```

## Details

- The discovery funnel's candidate pool is NOT guaranteed to be kebab-case slugs (`candidates` command sources plain quantity names like `A` or `impact_parameter` straight off `BridgeEdge`/canonical governing sets) — `candidateId` intentionally THROWS on those (the `~`-collision guard, see its docstring). A non-slug name can never be a ledger key (every `ADJUDICATIONS` entry is a valid slug), so such candidates are pre-filtered out of lookup rather than routed through the throwing path.

### TypeScript signatures

```ts
function annotateAdjudications(candidates: readonly VettedCandidate[]): readonly AnnotatedCandidate[]
```

## See Also

[`adjudicationFor`](adjudicationFor.md) · [`ADJUDICATIONS`](ADJUDICATIONS.md) · [`AnnotatedCandidate`](AnnotatedCandidate.md) · [`candidateId`](candidateId.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/adjudication.ts#L112`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/adjudication.ts#L112)

<!-- END GENERATED -->
