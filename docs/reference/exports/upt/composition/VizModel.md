[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / VizModel

# VizModel

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/composition/graph-viz.ts:186`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/graph-viz.ts#L186)

**Usage**

```ts
interface VizModel
```

The render model: normalized junctions, their connected components, and the two serializers.

## Import

```ts
import type { VizModel } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface VizModel
```

## Public Members

<a id="member-junctions"></a>
- `readonly junctions: readonly VizJunction[]` — *Unverified: no doc comment*
<a id="member-clusters"></a>
- `readonly clusters: readonly VizCluster[]` — *Unverified: no doc comment*
<a id="member-filterstats"></a>
- `readonly filterStats: VizFilterStats` — What filtering did. Present even when no filter was set (all kept).
<a id="member-filterlegend"></a>
- `readonly filterLegend: string | null` — One-line legend describing the filter, or `null` when none is in force.
<a id="member-tomermaid"></a>
- `toMermaid(): string` — *Unverified: no doc comment*
<a id="member-todot"></a>
- `toDot(): string` — *Unverified: no doc comment*

## See Also

[`buildVizModel`](buildVizModel.md) · [`edgeToJunction`](edgeToJunction.md) · [`VizCluster`](VizCluster.md) · [`VizFilterStats`](VizFilterStats.md) · [`VizJunction`](VizJunction.md) · [`VizOptions`](VizOptions.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/graph-viz.ts#L186`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/graph-viz.ts#L186)

<!-- END GENERATED -->
