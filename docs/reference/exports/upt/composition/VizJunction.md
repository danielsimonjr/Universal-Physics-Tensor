[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / VizJunction

# VizJunction

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/composition/graph-viz.ts:73`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/graph-viz.ts#L73)

**Usage**

```ts
interface VizJunction
```

A normalized equation junction: n source quantities → 1 target. The render model's unit of "equation", decoupled from both `BridgeEdge` and the internal `ProposedBridge` type (the CLI converts each into this shape).

## Import

```ts
import type { VizJunction } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface VizJunction
```

## Public Members

<a id="member-id"></a>
- `readonly id: string` — Graph id, e.g. `'be-42'` or `'IC-…'`.
<a id="member-label"></a>
- `readonly label: string` — Short human label.
<a id="member-status"></a>
- `readonly status: VizStatus` — *Unverified: no doc comment*
<a id="member-sources"></a>
- `readonly sources: readonly string[]` — Source quantity names.
<a id="member-target"></a>
- `readonly target: string` — Target quantity name.
<a id="member-relation"></a>
- `readonly relation?: RelationType` — The Atlas Phase 1 relation TYPE this junction's edge records, when one was recorded. Absent means "nobody has audited this edge", which is a different statement from "this edge is not an approximation" — the filtering in buildVizModel keeps the two apart and counts them separately.
<a id="member-beid"></a>
- `readonly beId?: number | null` — The catalog id this junction's edge cross-references, when it has one. Carried so evidence can be DERIVED at read time; no evidence tag is ever stored on a junction.

## See Also

[`buildVizModel`](buildVizModel.md) · [`edgeToJunction`](edgeToJunction.md) · [`VizCluster`](VizCluster.md) · [`VizFilterStats`](VizFilterStats.md) · [`VizModel`](VizModel.md) · [`VizOptions`](VizOptions.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/graph-viz.ts#L73`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/graph-viz.ts#L73)

<!-- END GENERATED -->
