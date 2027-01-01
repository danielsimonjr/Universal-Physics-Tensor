[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / RankedCandidate

# RankedCandidate

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `./probe` · **Source:** [`src/composition/probe/scoring.ts:71`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/probe/scoring.ts#L71)

**Usage**

```ts
interface RankedCandidate
```

One probe candidate with its scores and whether it is on the Pareto front.

## Import

```ts
import type { RankedCandidate } from 'universal-physics-tensor/probe';
```

## Details

### TypeScript signatures

```ts
interface RankedCandidate
```

## Public Members

<a id="member-record"></a>
- `readonly record: ProbeCandidateRecord` — *Unverified: no doc comment*
<a id="member-scores"></a>
- `readonly scores: ScoreVector` — *Unverified: no doc comment*
<a id="member-pareto"></a>
- `readonly pareto: boolean` — *Unverified: no doc comment*

## See Also

[`BackendCandidate`](BackendCandidate.md) · [`BackendRequest`](BackendRequest.md) · [`BackendResponse`](BackendResponse.md) · [`CorpusComparisonResult`](CorpusComparisonResult.md) · [`CorpusMatch`](CorpusMatch.md) · [`DesignBounds`](DesignBounds.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/probe/scoring.ts#L71`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/probe/scoring.ts#L71)

<!-- END GENERATED -->
