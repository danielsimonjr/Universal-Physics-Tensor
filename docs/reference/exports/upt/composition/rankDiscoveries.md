[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / rankDiscoveries

# rankDiscoveries

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/composition/discovery.ts:916`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/discovery.ts#L916)

**Usage**

```ts
rankDiscoveries(edges, opts?)
```

Run the full discovery funnel: propose cross-cluster candidates, vet each against the inference suite, and rank — `promising` first, then `promising-unchecked`, then the rest, and by score within a verdict. The output is the physicist's worklist (vetted, provenance-traced), not a list of discoveries.

## Import

```ts
import { rankDiscoveries } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
function rankDiscoveries(edges: readonly BridgeEdge[], opts?: DiscoveryOptions): VettedCandidate[]
```

## See Also

[`VettedCandidate`](VettedCandidate.md) · [`adjudicationFor`](adjudicationFor.md) · [`ADJUDICATIONS`](ADJUDICATIONS.md) · [`AliasDisposition`](AliasDisposition.md) · [`analyzeUserEquation`](analyzeUserEquation.md) · [`annotateAdjudications`](annotateAdjudications.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/discovery.ts#L916`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/discovery.ts#L916)

<!-- END GENERATED -->
