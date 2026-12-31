[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / enumerateCompositions

# enumerateCompositions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/composition/enumerate.ts:159`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/composition/enumerate.ts#L159)

**Usage**

```ts
enumerateCompositions(edges, opts)
```

Enumerate all valid ordered pairwise compositions over `edges`.

## Import

```ts
import { enumerateCompositions } from 'universal-physics-tensor';
```

## Details

- A table refusal is not in this report. {@link enumerateCompositionsWithRefusals} returns the same report plus that list.

## TypeScript Signatures

```ts
function enumerateCompositions(edges: ReadonlyArray<BridgeEdge>, opts?: EnumerationOptions): EnumerationReport
```

## See Also

[`CompositionCandidate`](CompositionCandidate.md) · [`DispositionRequired`](DispositionRequired.md) · [`EnumerationOptions`](EnumerationOptions.md) · [`EnumerationReport`](EnumerationReport.md) · [`REGISTERED_COMPOSITION_IDS`](REGISTERED_COMPOSITION_IDS.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/enumerate.ts#L159`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/composition/enumerate.ts#L159)

<!-- END GENERATED -->
