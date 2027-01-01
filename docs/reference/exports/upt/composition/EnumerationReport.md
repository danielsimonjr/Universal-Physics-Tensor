[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / EnumerationReport

# EnumerationReport

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/composition/enumerate.ts:106`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/enumerate.ts#L106)

**Usage**

```ts
interface EnumerationReport
```

Enumeration report.

## Import

```ts
import type { EnumerationReport } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface EnumerationReport
```

## Public Members

<a id="member-all"></a>
- `readonly all: readonly CompositionCandidate[]` — *Unverified: no doc comment*
<a id="member-registered"></a>
- `readonly registered: readonly CompositionCandidate[]` — *Unverified: no doc comment*
<a id="member-novel"></a>
- `readonly novel: readonly CompositionCandidate[]` — *Unverified: no doc comment*
<a id="member-requiresdisposition"></a>
- `readonly requiresDisposition: readonly DispositionRequired[]` — v0.11: name-colliding pairs awaiting an AliasDisposition.
<a id="member-prooftargets"></a>
- `readonly proofTargets: readonly { readonly first: BridgeEdge; readonly second: BridgeEdge; readonly expr: ExprNode; }[]` — Pairs `composeSymbolic` accepts, when a seed set was supplied. Empty on the default call.
<a id="member-notsubstitutable"></a>
- `readonly notSubstitutable: readonly { readonly first: BridgeEdge; readonly second: BridgeEdge; }[]` — Pairs only `composeEdges` accepts, when a seed set was supplied. Empty on the default call. Unclassified.

## See Also

[`CompositionCandidate`](CompositionCandidate.md) · [`DispositionRequired`](DispositionRequired.md) · [`enumerateCompositions`](enumerateCompositions.md) · [`EnumerationOptions`](EnumerationOptions.md) · [`REGISTERED_COMPOSITION_IDS`](REGISTERED_COMPOSITION_IDS.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/enumerate.ts#L106`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/enumerate.ts#L106)

<!-- END GENERATED -->
