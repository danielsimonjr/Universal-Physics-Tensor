[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / candidateId

# candidateId

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/composition/adjudication.ts:33`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/adjudication.ts#L33)

**Usage**

```ts
candidateId(a, b)
```

Stable identity for an identification hypothesis: the two quantity names, sorted, joined with `~`. Deliberately excludes score/verdict/dimension so ids survive funnel-internal changes. NOT rename-proof: a quantity rename (alias disposition) must update `ADJUDICATIONS` in the SAME commit — the calibration benchmark's seed-resolution test enforces this.

## Import

```ts
import { candidateId } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
function candidateId(a: string, b: string): string
```

## See Also

[`adjudicationFor`](adjudicationFor.md) · [`ADJUDICATIONS`](ADJUDICATIONS.md) · [`annotateAdjudications`](annotateAdjudications.md) · [`AnnotatedCandidate`](AnnotatedCandidate.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/adjudication.ts#L33`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/adjudication.ts#L33)

<!-- END GENERATED -->
