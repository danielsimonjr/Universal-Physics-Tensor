[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / evaluateEdge

# evaluateEdge

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/composition/edge.ts:397`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/edge.ts#L397)

**Usage**

```ts
evaluateEdge(edge, inputs)
```

Domain-checked evaluation: throws DomainViolationError when `inputs` violate `edge.domain`, otherwise returns `edge.evaluate`. An alias is copied onto its source name first. An unset coefficient throws CoefficientUnsetError instead of a monomial times 1.

## Import

```ts
import { evaluateEdge } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
function evaluateEdge(edge: BridgeEdge, inputs: Record<string, number>): number
```

## See Also

[`BridgeEdge`](BridgeEdge.md) · [`CoefficientUnsetError`](CoefficientUnsetError.md) · [`CompositionAliasError`](CompositionAliasError.md) · [`CompositionDimensionError`](CompositionDimensionError.md) · [`CompositionJunctionError`](CompositionJunctionError.md) · [`EdgeConfidence`](EdgeConfidence.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/edge.ts#L397`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/edge.ts#L397)

<!-- END GENERATED -->
