[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / VizStatus

# VizStatus

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** type · **Entry:** `.` · **Source:** [`src/composition/graph-viz.ts:33`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/graph-viz.ts#L33)

**Usage**

```ts
type VizStatus
```

Epistemic status of a junction — drives node colour/shape. Bridges carry their catalog confidence; `law` is a diagonal/established-physics edge; `proposed` is a machine-derived, unadjudicated relation (rendered quarantined).

## Import

```ts
import type { VizStatus } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
type VizStatus =
  | 'law'
  | 'established'
  | 'speculative'
  | 'highly-speculative'
  | 'proposed'
  | 'user'
  | 'poster'
  | 'association';
```

## See Also

[`buildVizModel`](buildVizModel.md) · [`edgeToJunction`](edgeToJunction.md) · [`VizCluster`](VizCluster.md) · [`VizFilterStats`](VizFilterStats.md) · [`VizJunction`](VizJunction.md) · [`VizModel`](VizModel.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/graph-viz.ts#L33`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/graph-viz.ts#L33)

<!-- END GENERATED -->
