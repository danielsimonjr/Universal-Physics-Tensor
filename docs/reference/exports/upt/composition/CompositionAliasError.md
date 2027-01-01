[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / CompositionAliasError

# CompositionAliasError

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** class · **Entry:** `.` · **Source:** [`src/composition/edge.ts:277`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/edge.ts#L277)

**Usage**

```ts
new CompositionAliasError(message)
```

The operands share a source name without a recorded disposition. Object identity alone cannot distinguish accidental aliasing from deliberate sharing (Adam vet A-1).

## Import

```ts
import { CompositionAliasError } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
class CompositionAliasError
new CompositionAliasError(message: string): CompositionAliasError
```

## See Also

[`BridgeEdge`](BridgeEdge.md) · [`CoefficientUnsetError`](CoefficientUnsetError.md) · [`CompositionDimensionError`](CompositionDimensionError.md) · [`CompositionJunctionError`](CompositionJunctionError.md) · [`EdgeConfidence`](EdgeConfidence.md) · [`evaluateEdge`](evaluateEdge.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/edge.ts#L277`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/edge.ts#L277)

<!-- END GENERATED -->
