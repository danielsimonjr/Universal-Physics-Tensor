[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / VizOptions

# VizOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/composition/graph-viz.ts:145`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/composition/graph-viz.ts#L145)

**Usage**

```ts
interface VizOptions
```

Options for {@link buildVizModel}.

## Import

```ts
import type { VizOptions } from 'universal-physics-tensor';
```

## TypeScript Signatures

```ts
interface VizOptions
```

## Public Members

<a id="member-title"></a>
- `readonly title?: string` — Diagram title (used as the graph label).
<a id="member-extrajunctions"></a>
- `readonly extraJunctions?: readonly VizJunction[]` — Already-normalized extra junctions to overlay (e.g. proposed relations).
<a id="member-relation"></a>
- `readonly relation?: RelationType` — Keep only junctions whose recorded relation is this type.  ⚠ Setting ANY filter changes what a missing overlay MEANS. Unfiltered, an edge with no `relation` is kept — the map is about connectivity and an unaudited edge still connects. Filtered, it is dropped, because it cannot be shown to satisfy the filter. The count of those drops is reported separately in {@link VizFilterStats} and printed in the legend.
<a id="member-evidence"></a>
- `readonly evidence?: EvidenceTag` — Keep only junctions whose DERIVED evidence set contains this tag.  Evidence is never stored. It is derived from the catalog row named by the junction's `beId`, every time it is asked for; a junction with no numeric `beId` cannot be evaluated and counts as LACKING metadata, not as non-matching.
<a id="member-deriveevidence"></a>
- `readonly deriveEvidence?: (beId: number) => ReadonlySet<EvidenceTag>` — The derivation used when `evidence` is set. The catalog derivation lives with the CLI (`cli/map-evidence.ts`), which passes it. This module does not import that derivation. A junction with a numeric `beId` and no function here cannot be evaluated, and the filter throws rather than rendering an unfiltered map as a filtered one. A junction with no numeric `beId` is lacking metadata and does not call the function.

## See Also

[`buildVizModel`](buildVizModel.md) · [`edgeToJunction`](edgeToJunction.md) · [`VizCluster`](VizCluster.md) · [`VizFilterStats`](VizFilterStats.md) · [`VizJunction`](VizJunction.md) · [`VizModel`](VizModel.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/graph-viz.ts#L145`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/composition/graph-viz.ts#L145)

<!-- END GENERATED -->
