[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / classifyIdentifiability

# classifyIdentifiability

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/composition/identifiability.ts:620`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/identifiability.ts#L620)

**Usage**

```ts
classifyIdentifiability(edges, knownNames, targetName, opts?)
```

Classify the structural identifiability of `targetName` given `knownNames` over `edges`. See the module docs and docs/planning/Identifiability-Classifier-Design-Note.md.

## Import

```ts
import { classifyIdentifiability } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
function classifyIdentifiability(edges: readonly BridgeEdge[], knownNames: readonly string[], targetName: string, opts?: IdentifiabilityOptions): IdentifiabilityResult
```

## See Also

[`classifyAll`](classifyAll.md) · [`forwardClosure`](forwardClosure.md) · [`identifiabilityByRank`](identifiabilityByRank.md) · [`IdentifiabilityOptions`](IdentifiabilityOptions.md) · [`IdentifiabilityResult`](IdentifiabilityResult.md) · [`IdentifiabilityVerdict`](IdentifiabilityVerdict.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/identifiability.ts#L620`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/identifiability.ts#L620)

<!-- END GENERATED -->
