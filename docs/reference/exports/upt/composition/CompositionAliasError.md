[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / CompositionAliasError

# CompositionAliasError

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** class · **Entry:** `.` · **Source:** [`src/composition/edge.ts:277`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/composition/edge.ts#L277)

**Usage**

```ts
new CompositionAliasError(message)
```

The operands share a source name without a recorded disposition. Object identity alone cannot distinguish accidental aliasing from deliberate sharing (Adam vet A-1).

## Import

```ts
import { CompositionAliasError } from 'universal-physics-tensor';
```

## TypeScript Signatures

```ts
class CompositionAliasError
new CompositionAliasError(message: string): CompositionAliasError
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

[`BridgeEdge`](BridgeEdge.md) · [`CoefficientUnsetError`](CoefficientUnsetError.md) · [`CompositionDimensionError`](CompositionDimensionError.md) · [`CompositionJunctionError`](CompositionJunctionError.md) · [`EdgeConfidence`](EdgeConfidence.md) · [`evaluateEdge`](evaluateEdge.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/edge.ts#L277`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/composition/edge.ts#L277)

<!-- END GENERATED -->
