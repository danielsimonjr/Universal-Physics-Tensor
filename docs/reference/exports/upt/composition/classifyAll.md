[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / classifyAll

# classifyAll

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/composition/identifiability.ts:717`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/identifiability.ts#L717)

**Usage**

```ts
classifyAll(edges, knownNames, opts?)
```

Classify every quantity that is some edge's target, against one known set. The natural feeder for a retrodiction harness (mask a node, ask whether the graph recovers it). Sorted by target name.

## Import

```ts
import { classifyAll } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
function classifyAll(edges: readonly BridgeEdge[], knownNames: readonly string[], opts?: IdentifiabilityOptions): IdentifiabilityResult[]
```

## See Also

[`classifyIdentifiability`](classifyIdentifiability.md) · [`forwardClosure`](forwardClosure.md) · [`identifiabilityByRank`](identifiabilityByRank.md) · [`IdentifiabilityOptions`](IdentifiabilityOptions.md) · [`IdentifiabilityResult`](IdentifiabilityResult.md) · [`IdentifiabilityVerdict`](IdentifiabilityVerdict.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/identifiability.ts#L717`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/identifiability.ts#L717)

<!-- END GENERATED -->
