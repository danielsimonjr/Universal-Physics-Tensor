[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / dimensionAdjacency

# dimensionAdjacency

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/composition/dimension-adjacency.ts:40`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/dimension-adjacency.ts#L40)

**Usage**

```ts
dimensionAdjacency(quantities, referenceDims)
```

For every distinct quantity whose `name` is absent from `referenceDims` but whose `dim` matches ≥1 reference quantity (dimensionless excluded), list the same-dimension reference candidates. Sorted by quantity name; candidates sorted. A review surface — same dimension ≠ same quantity.

## Import

```ts
import { dimensionAdjacency } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
function dimensionAdjacency(quantities: Iterable<{ readonly name: string; readonly dim: Dimension; }>, referenceDims: ReadonlyMap<string, Dimension>): DimensionAdjacency[]
```

## See Also

[`DimensionAdjacency`](DimensionAdjacency-interface-2.md) · [`adjudicationFor`](adjudicationFor.md) · [`ADJUDICATIONS`](ADJUDICATIONS.md) · [`AliasDisposition`](AliasDisposition.md) · [`analyzeUserEquation`](analyzeUserEquation.md) · [`annotateAdjudications`](annotateAdjudications.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/dimension-adjacency.ts#L40`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/dimension-adjacency.ts#L40)

<!-- END GENERATED -->
