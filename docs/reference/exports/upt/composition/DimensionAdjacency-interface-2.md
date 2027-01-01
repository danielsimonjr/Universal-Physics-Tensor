[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / DimensionAdjacency

# DimensionAdjacency

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/composition/dimension-adjacency.ts:23`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/dimension-adjacency.ts#L23)

**Usage**

```ts
interface DimensionAdjacency
```

A name-divergent quantity and the reference quantities it dimension-matches.

## Import

```ts
import type { DimensionAdjacency } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface DimensionAdjacency
```

## Public Members

<a id="member-name"></a>
- `readonly name: string` — The quantity name (absent from the reference vocabulary).
<a id="member-dim"></a>
- `readonly dim: string` — Its formatted dimension.
<a id="member-candidates"></a>
- `readonly candidates: readonly string[]` — Reference quantities of the SAME dimension — candidates for review.

## See Also

[`dimensionAdjacency`](dimensionAdjacency.md) · [`adjudicationFor`](adjudicationFor.md) · [`ADJUDICATIONS`](ADJUDICATIONS.md) · [`AliasDisposition`](AliasDisposition.md) · [`analyzeUserEquation`](analyzeUserEquation.md) · [`annotateAdjudications`](annotateAdjudications.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/dimension-adjacency.ts#L23`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/dimension-adjacency.ts#L23)

<!-- END GENERATED -->
