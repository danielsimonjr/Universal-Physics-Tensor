[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / SvgRendererUnavailableError

# SvgRendererUnavailableError

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** class · **Entry:** `.` · **Source:** [`src/composition/graph-viz-svg.ts:23`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/composition/graph-viz-svg.ts#L23)

**Usage**

```ts
new SvgRendererUnavailableError(message)
```

Thrown by {@link renderDotToSvg} when the optional `@viz-js/viz` peer is not installed. The message names the install command and the no-install alternative.

## Import

```ts
import { SvgRendererUnavailableError } from 'universal-physics-tensor';
```

## TypeScript Signatures

```ts
class SvgRendererUnavailableError
new SvgRendererUnavailableError(message?: string): SvgRendererUnavailableError
```

## Public Members

<a id="member-name"></a>
- `name: string` — *Unverified: no doc comment*
<a id="member-message"></a>
- `message: string` — *Unverified: no doc comment*
<a id="member-stack"></a>
- `stack?: string` — *Unverified: no doc comment*
<a id="member-cause"></a>
- `cause?: unknown` — *Unverified: no doc comment*

## See Also

[`renderDotToSvg`](renderDotToSvg.md) · [`adjudicationFor`](adjudicationFor.md) · [`ADJUDICATIONS`](ADJUDICATIONS.md) · [`AliasDisposition`](AliasDisposition.md) · [`analyzeUserEquation`](analyzeUserEquation.md) · [`AnalyzeUserEquationOptions`](AnalyzeUserEquationOptions.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/graph-viz-svg.ts#L23`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/composition/graph-viz-svg.ts#L23)

<!-- END GENERATED -->
