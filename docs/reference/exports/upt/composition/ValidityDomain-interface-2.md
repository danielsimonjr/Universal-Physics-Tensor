[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / ValidityDomain

# ValidityDomain

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/composition/edge.ts:35`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/edge.ts#L35)

**Usage**

```ts
interface ValidityDomain
```

Validity domain for a bridge. The predicate receives the same keyed inputs as `evaluate` and returns whether the edge's formula applies there (e.g. weak-field, positive mass, bound orbit).

## Import

```ts
import type { ValidityDomain } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface ValidityDomain
```

## Public Members

<a id="member-description"></a>
- `readonly description: string` — The conditions written out, read from the same text the predicate runs (a catalog relation's `holds`).
<a id="member-predicate"></a>
- `readonly predicate: (inputs: Record<string, number>) => boolean` — Whether every condition holds.
<a id="member-violations"></a>
- `readonly violations: (inputs: Record<string, number>, keyOf?: (name: string) => string) => readonly DomainViolation[]` — The conditions `inputs` violate, each written with the caller's keys and naming the inputs it reads; empty exactly when `predicate` holds. `keyOf` maps a name the domain reads to the key the caller gave; a name it does not map is its own key.

## See Also

[`BridgeEdge`](BridgeEdge.md) · [`CoefficientUnsetError`](CoefficientUnsetError.md) · [`CompositionAliasError`](CompositionAliasError.md) · [`CompositionDimensionError`](CompositionDimensionError.md) · [`CompositionJunctionError`](CompositionJunctionError.md) · [`EdgeConfidence`](EdgeConfidence.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/edge.ts#L35`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/edge.ts#L35)

<!-- END GENERATED -->
