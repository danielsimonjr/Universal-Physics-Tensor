[Universal Physics Tensor Reference](../../index.md) / [atlas](index.md) / NormTransport

# NormTransport

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `./atlas` · **Source:** [`src/atlas/types.ts:70`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/atlas/types.ts#L70)

**Usage**

```ts
interface NormTransport
```

An exact bridge's declaration of how its map acts on ONE norm, in ONE direction: a bound stated in `from` about `fromModel` becomes a bound in `to` about `toModel`, multiplied by `K`. Design: `docs/planning/ADR-transported-norm-composition.md`.

## Import

```ts
import type { NormTransport } from 'universal-physics-tensor/atlas';
```

## Details

- Without a declaration an exact map contributes the identity in no norm, and a route through it after a normed bound carries no bound (`'norm-not-stated'`). A declaration licenses exactly the norm and direction it names; every other norm, and the reverse direction, stay refused.

### TypeScript signatures

```ts
interface NormTransport
```

## Public Members

<a id="member-id"></a>
- `readonly id: string` — `'nt-spring-lc-relative-period'`; also the `recordId` of its registered witness.
<a id="member-frommodel"></a>
- `readonly fromModel: string` — The model the bound is about before the map.
<a id="member-tomodel"></a>
- `readonly toModel: string` — The model the transported bound is about.
<a id="member-from"></a>
- `readonly from: string` — The norm the incoming bound must state, verbatim.
<a id="member-to"></a>
- `readonly to: string` — The norm the transported bound holds in.
<a id="member-k"></a>
- `readonly K: number` — The factor the map multiplies the error by: the supremum of KAt over domain.
<a id="member-kat"></a>
- `readonly KAt: (params: Readonly<Record<string, number>>) => number` — The same factor at a point, in closed form.
<a id="member-domain"></a>
- `readonly domain: string` — Where `K` is the supremum.
<a id="member-derivation"></a>
- `readonly derivation: string` — Why the map acts on the norm by `K`.
<a id="member-timemap"></a>
- `readonly timeMap: { readonly map: string; readonly uniform: boolean; readonly horizon: string; readonly restateHorizon: (holds: (t: number, params: Readonly<Record<string, number>>) => boolean) => (t: number, params: Readonly<Record<string, number>>) => boolean; }` — *Unverified: no doc comment*
<a id="member-uniformity"></a>
- `readonly uniformity: string` — What the incoming bound's uniformity becomes; the list is carried unchanged when the map preserves it.
<a id="member-witness"></a>
- `readonly witness: Witness` — The check that the map acts on the norm by `K`.
<a id="member-basis"></a>
- `readonly basis: "numerically-supported" | "symbolically-checked"` — The evidence tag the witness supports when it checks; never `'formally-proved'`.

## See Also

[`ApproximationBound`](ApproximationBound.md) · [`AtlasBridge`](AtlasBridge.md) · [`AtlasRejection`](AtlasRejection.md) · [`Counterexample`](Counterexample.md) · [`EvidenceTag`](EvidenceTag.md) · [`LimitCharacter`](LimitCharacter.md)

## Reference

- [Public API index](../../../API.md)
- [atlas category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/atlas/types.ts#L70`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/atlas/types.ts#L70)

<!-- END GENERATED -->
