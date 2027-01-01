[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / buildVizModel

# buildVizModel

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/composition/graph-viz.ts:533`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/graph-viz.ts#L533)

**Usage**

```ts
buildVizModel(edges, opts?)
```

Build the bipartite, clustered render model from a graph (+ optional overlay). Quantity names are canonicalized via `QUANTITY_IDENTIFICATIONS` so the clustering matches the authoritative linkageMap.

## Import

```ts
import { buildVizModel } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
function buildVizModel(edges: readonly BridgeEdge[], opts?: VizOptions): VizModel
```

## See Also

[`edgeToJunction`](edgeToJunction.md) · [`VizCluster`](VizCluster.md) · [`VizFilterStats`](VizFilterStats.md) · [`VizJunction`](VizJunction.md) · [`VizModel`](VizModel.md) · [`VizOptions`](VizOptions.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/graph-viz.ts#L533`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/graph-viz.ts#L533)

<!-- END GENERATED -->
