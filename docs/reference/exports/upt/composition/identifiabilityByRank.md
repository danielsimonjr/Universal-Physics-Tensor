[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / identifiabilityByRank

# identifiabilityByRank

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/composition/identifiability.ts:509`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/identifiability.ts#L509)

**Usage**

```ts
identifiabilityByRank(edges, knownNames, opts?)
```

The log-space rank: which quantities the monomial edges determine from `knownNames`, whichever direction each law is read, how many independent consistency checks the system carries, and which laws were read in reverse. Identifications stay directed, as in forwardClosure: a name they reach joins the known rows, and the system is solved again until nothing new is determined. Non-monomial edges contribute nothing here; the forward closure is their instrument.

## Import

```ts
import { identifiabilityByRank } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
function identifiabilityByRank(edges: readonly BridgeEdge[], knownNames: readonly string[], opts?: IdentifiabilityOptions): RankIdentifiability
```

## See Also

[`classifyAll`](classifyAll.md) · [`classifyIdentifiability`](classifyIdentifiability.md) · [`forwardClosure`](forwardClosure.md) · [`IdentifiabilityOptions`](IdentifiabilityOptions.md) · [`IdentifiabilityResult`](IdentifiabilityResult.md) · [`IdentifiabilityVerdict`](IdentifiabilityVerdict.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/identifiability.ts#L509`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/identifiability.ts#L509)

<!-- END GENERATED -->
