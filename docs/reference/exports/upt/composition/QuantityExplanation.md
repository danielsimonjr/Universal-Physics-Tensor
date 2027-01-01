[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / QuantityExplanation

# QuantityExplanation

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/composition/explain.ts:110`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/explain.ts#L110)

**Usage**

```ts
interface QuantityExplanation
```

The unified explanation of one quantity.

## Import

```ts
import type { QuantityExplanation } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface QuantityExplanation
```

## Public Members

<a id="member-target"></a>
- `readonly target: string` — *Unverified: no doc comment*
<a id="member-known"></a>
- `readonly known: readonly string[]` — *Unverified: no doc comment*
<a id="member-identifiability"></a>
- `readonly identifiability: IdentifiabilityResult` — Structural verdict (under/exactly/over-determined or given).
<a id="member-derivations"></a>
- `readonly derivations: readonly DerivationExplanation[]` — One entry per independent derivation the classifier found.
<a id="member-consistency"></a>
- `readonly consistency?: RetrodictionResult` — Retrodiction result, present when ≥2 derivations fired on values.
<a id="member-bound"></a>
- `readonly bound?: "lower" | "upper"` — Direction when all derivations compute the same kind of bound on the observable.
<a id="member-recoveredvalue"></a>
- `readonly recoveredValue?: number` — Agreed recovered value or bound (consistent or single), when values supplied.
<a id="member-confidence"></a>
- `readonly confidence?: EdgeConfidence` — Weakest confidence among the routes contributing to the recovered value.
<a id="member-coefficient"></a>
- `readonly coefficient?: "group" | "sourced" | "unset"` — Where the numeric factor came from. `unset` is not the same as a missing `recoveredValue`: the inputs were read and the factor has no source. `group` means a bound dimensionless group supplied it.
<a id="member-dimensional"></a>
- `readonly dimensional?: DimensionalDeterminationResult` — Whether the KNOWN set dimensionally fixes the target (Buckingham-π); absent when the target has no resolvable dimension.
<a id="member-refusals"></a>
- `readonly refusals?: readonly RetrodictionRefusal[]` — Derivations that refused the given values, each under its own kind (`RetrodictionRefusal`).
<a id="member-blockingfrontier"></a>
- `readonly blockingFrontier: readonly string[]` — Upstream gaps for an under-determined target (from the classifier).
<a id="member-summary"></a>
- `readonly summary: string` — Plain-language synthesis of the above.

## See Also

[`DerivationExplanation`](DerivationExplanation.md) · [`ExplainOptions`](ExplainOptions.md) · [`explainQuantity`](explainQuantity.md) · [`adjudicationFor`](adjudicationFor.md) · [`ADJUDICATIONS`](ADJUDICATIONS.md) · [`AliasDisposition`](AliasDisposition.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/explain.ts#L110`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/explain.ts#L110)

<!-- END GENERATED -->
