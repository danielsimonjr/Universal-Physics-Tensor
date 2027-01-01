[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / DispositionRequired

# DispositionRequired

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/composition/enumerate.ts:50`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/enumerate.ts#L50)

**Usage**

```ts
interface DispositionRequired
```

A pair that is junction- and dimension-compatible but whose composed sources would collide on a quantity name without a recorded disposition. The enumerator surfaces these for human judgment instead of silently aliasing them.

## Import

```ts
import type { DispositionRequired } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface DispositionRequired
```

## Public Members

<a id="member-first"></a>
- `readonly first: BridgeEdge` — *Unverified: no doc comment*
<a id="member-second"></a>
- `readonly second: BridgeEdge` — *Unverified: no doc comment*
<a id="member-composedid"></a>
- `readonly composedId: string` — *Unverified: no doc comment*
<a id="member-message"></a>
- `readonly message: string` — *Unverified: no doc comment*

## See Also

[`CompositionCandidate`](CompositionCandidate.md) · [`enumerateCompositions`](enumerateCompositions.md) · [`EnumerationOptions`](EnumerationOptions.md) · [`EnumerationReport`](EnumerationReport.md) · [`REGISTERED_COMPOSITION_IDS`](REGISTERED_COMPOSITION_IDS.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/enumerate.ts#L50`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/enumerate.ts#L50)

<!-- END GENERATED -->
