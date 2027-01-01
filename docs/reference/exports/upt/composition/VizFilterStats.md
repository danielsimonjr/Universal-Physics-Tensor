[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / VizFilterStats

# VizFilterStats

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/composition/graph-viz.ts:109`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/graph-viz.ts#L109)

**Usage**

```ts
interface VizFilterStats
```

Why junctions were left out of a filtered map.

## Import

```ts
import type { VizFilterStats } from 'universal-physics-tensor';
```

## Details

- The two dropped counts are SEPARATE on purpose. An edge dropped for not matching the filter answered the question; an edge dropped for carrying no overlay never got asked. Folding them together would let an unaudited graph render as a complete answer to a question nobody could put to it.

### TypeScript signatures

```ts
interface VizFilterStats
```

## Public Members

<a id="member-total"></a>
- `readonly total: number` — Junctions considered, before filtering.
<a id="member-kept"></a>
- `readonly kept: number` — Junctions rendered.
<a id="member-droppednotmatching"></a>
- `readonly droppedNotMatching: number` — Dropped because their recorded metadata did not match the filter.
<a id="member-droppedmissingmetadata"></a>
- `readonly droppedMissingMetadata: number` — Dropped because they carry no metadata the filter could read.
<a id="member-relation"></a>
- `readonly relation?: RelationType` — The `relation` filter in force, if any.
<a id="member-evidence"></a>
- `readonly evidence?: EvidenceTag` — The `evidence` filter in force, if any.

## See Also

[`buildVizModel`](buildVizModel.md) · [`edgeToJunction`](edgeToJunction.md) · [`VizCluster`](VizCluster.md) · [`VizJunction`](VizJunction.md) · [`VizModel`](VizModel.md) · [`VizOptions`](VizOptions.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/graph-viz.ts#L109`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/graph-viz.ts#L109)

<!-- END GENERATED -->
