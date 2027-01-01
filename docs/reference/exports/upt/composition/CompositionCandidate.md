[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / CompositionCandidate

# CompositionCandidate

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/composition/enumerate.ts:33`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/enumerate.ts#L33)

**Usage**

```ts
interface CompositionCandidate
```

One successful pairwise composition found by the enumerator.

## Import

```ts
import type { CompositionCandidate } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface CompositionCandidate
```

## Public Members

<a id="member-first"></a>
- `readonly first: BridgeEdge` — *Unverified: no doc comment*
<a id="member-second"></a>
- `readonly second: BridgeEdge` — *Unverified: no doc comment*
<a id="member-edge"></a>
- `readonly edge: BridgeEdge` — The composed edge (carries demoted confidence, piped domain).
<a id="member-novel"></a>
- `readonly novel: boolean` — True when the composed id is NOT in the registered set.

## See Also

[`DispositionRequired`](DispositionRequired.md) · [`enumerateCompositions`](enumerateCompositions.md) · [`EnumerationOptions`](EnumerationOptions.md) · [`EnumerationReport`](EnumerationReport.md) · [`REGISTERED_COMPOSITION_IDS`](REGISTERED_COMPOSITION_IDS.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/enumerate.ts#L33`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/enumerate.ts#L33)

<!-- END GENERATED -->
