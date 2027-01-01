[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / VizCluster

# VizCluster

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/composition/graph-viz.ts:129`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/composition/graph-viz.ts#L129)

**Usage**

```ts
interface VizCluster
```

One connected component of the bipartite graph.

## Import

```ts
import type { VizCluster } from 'universal-physics-tensor';
```

## TypeScript Signatures

```ts
interface VizCluster
```

## Public Members

<a id="member-junctionids"></a>
- `readonly junctionIds: readonly string[]` — Junction ids in this component.
<a id="member-quantities"></a>
- `readonly quantities: readonly string[]` — Distinct (canonical) quantity names touched by this component.
<a id="member-size"></a>
- `readonly size: number` — Number of junctions (the cluster "size", matching `linkageMap`).
<a id="member-anchored"></a>
- `readonly anchored: boolean` — Contains a `law`/`established` junction (anchored to known physics).

## See Also

[`buildVizModel`](buildVizModel.md) · [`edgeToJunction`](edgeToJunction.md) · [`VizFilterStats`](VizFilterStats.md) · [`VizJunction`](VizJunction.md) · [`VizModel`](VizModel.md) · [`VizOptions`](VizOptions.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/graph-viz.ts#L129`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/composition/graph-viz.ts#L129)

<!-- END GENERATED -->
