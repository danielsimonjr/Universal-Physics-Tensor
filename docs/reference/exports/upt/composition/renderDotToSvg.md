[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / renderDotToSvg

# renderDotToSvg

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/composition/graph-viz-svg.ts:49`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/graph-viz-svg.ts#L49)

**Usage**

```ts
renderDotToSvg(dot)
```

Render Graphviz DOT source (e.g. buildVizModel's `toDot()`) to an SVG document string. Lazy-loads the optional `@viz-js/viz` peer.

## Import

```ts
import { renderDotToSvg } from 'universal-physics-tensor';
```

## Details

- **Throws:** SvgRendererUnavailableError if the peer is not installed.

### TypeScript signatures

```ts
function renderDotToSvg(dot: string): Promise<string>
```

## See Also

[`SvgRendererUnavailableError`](SvgRendererUnavailableError.md) · [`adjudicationFor`](adjudicationFor.md) · [`ADJUDICATIONS`](ADJUDICATIONS.md) · [`AliasDisposition`](AliasDisposition.md) · [`analyzeUserEquation`](analyzeUserEquation.md) · [`annotateAdjudications`](annotateAdjudications.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/graph-viz-svg.ts#L49`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/graph-viz-svg.ts#L49)

<!-- END GENERATED -->
