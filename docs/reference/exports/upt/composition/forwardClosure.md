[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / forwardClosure

# forwardClosure

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/composition/identifiability.ts:152`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/identifiability.ts#L152)

**Usage**

```ts
forwardClosure(edges, knownNames, identifications?)
```

The monotone forward closure: the least set ⊇ `knownNames` closed under "all of an edge's sources determinable ⟹ its target determinable", with identifications expanding it as directed name-equivalences.

## Import

```ts
import { forwardClosure } from 'universal-physics-tensor';
```

## Details

- A parameter-free edge (empty `sources`) fires unconditionally — its target is in every closure (a constant is always determinable).

### TypeScript signatures

```ts
function forwardClosure(edges: readonly BridgeEdge[], knownNames: readonly string[], identifications?: readonly QuantityIdentification[]): Set<string>
```

## See Also

[`classifyAll`](classifyAll.md) · [`classifyIdentifiability`](classifyIdentifiability.md) · [`identifiabilityByRank`](identifiabilityByRank.md) · [`IdentifiabilityOptions`](IdentifiabilityOptions.md) · [`IdentifiabilityResult`](IdentifiabilityResult.md) · [`IdentifiabilityVerdict`](IdentifiabilityVerdict.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/identifiability.ts#L152`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/identifiability.ts#L152)

<!-- END GENERATED -->
