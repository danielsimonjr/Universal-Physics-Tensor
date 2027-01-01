[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / edgeToJunction

# edgeToJunction

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/composition/graph-viz.ts:221`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/graph-viz.ts#L221)

**Usage**

```ts
edgeToJunction(edge)
```

Map a `BridgeEdge` to a `VizJunction` (raw quantity names).

## Import

```ts
import { edgeToJunction } from 'universal-physics-tensor';
```

## Details

- The display label is the compact catalog id (`BE-<n>`) when the edge is catalog-backed, else the edge's own label — a *map* reads better with short junction names; the full formula stays in the catalog.

### TypeScript signatures

```ts
function edgeToJunction(edge: BridgeEdge): VizJunction
```

## See Also

[`buildVizModel`](buildVizModel.md) · [`VizCluster`](VizCluster.md) · [`VizFilterStats`](VizFilterStats.md) · [`VizJunction`](VizJunction.md) · [`VizModel`](VizModel.md) · [`VizOptions`](VizOptions.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/graph-viz.ts#L221`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/graph-viz.ts#L221)

<!-- END GENERATED -->
