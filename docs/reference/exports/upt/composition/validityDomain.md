[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / validityDomain

# validityDomain

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/composition/edge.ts:62`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/edge.ts#L62)

**Usage**

```ts
validityDomain(condition, names?, declared?)
```

The validity domain a condition states, in the catalog's condition grammar (`v > 0 and abs(x) < 1`; `true` for none). The predicate, the description and the violations are all read from that one text. `names` lists the hyphenated quantity names the condition reads beyond the registered ones; registered constants are bound. `declared` lists the constant names the condition may take as inputs (a relation's own sources).

## Import

```ts
import { validityDomain } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
function validityDomain(condition: string, names?: readonly string[], declared?: readonly string[]): ValidityDomain
```

## See Also

[`BridgeEdge`](BridgeEdge.md) · [`CoefficientUnsetError`](CoefficientUnsetError.md) · [`CompositionAliasError`](CompositionAliasError.md) · [`CompositionDimensionError`](CompositionDimensionError.md) · [`CompositionJunctionError`](CompositionJunctionError.md) · [`EdgeConfidence`](EdgeConfidence.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/edge.ts#L62`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/edge.ts#L62)

<!-- END GENERATED -->
