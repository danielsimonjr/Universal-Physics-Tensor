[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / DerivationExplanation

# DerivationExplanation

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/composition/explain.ts:53`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/explain.ts#L53)

**Usage**

```ts
interface DerivationExplanation
```

One structural derivation of the target, with the recovered value when ground-truth values were supplied.

## Import

```ts
import type { DerivationExplanation } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface DerivationExplanation
```

## Public Members

<a id="member-edge"></a>
- `readonly edge: string` — *Unverified: no doc comment*
<a id="member-beid"></a>
- `readonly beId: number | null` — The catalog bridge the last edge encodes (`BridgeEdge.beId`), `null` for a law or an uncatalogued edge. Two routes with the same `beId` are one bridge restated, so their agreement is algebra, not a check.
<a id="member-label"></a>
- `readonly label: string` — *Unverified: no doc comment*
<a id="member-sources"></a>
- `readonly sources: readonly string[]` — The edge's immediate (last-hop) source quantities.
<a id="member-leafinputs"></a>
- `readonly leafInputs: readonly string[]` — The LEAF inputs this derivation ultimately depends on — its immediate sources traced back through every intermediate to the known set. The full-chain (leaf-to-target) view, vs `sources` (last-hop). A subset of the known set.
<a id="member-dimensionalform"></a>
- `readonly dimensionalForm?: { readonly monomial: Readonly<Record<string, number>>; readonly formula: string; }` — The target as a dimensionless-constant-times-monomial in the LEAF inputs, when those leaves dimensionally fix it (Buckingham-π over the full chain). Absent when the leaves rely on dimensionful constants baked into the evaluators (the common case for the bridge graph).
<a id="member-value"></a>
- `readonly value?: number` — Value recovered via this derivation (only when values were given).
<a id="member-bound"></a>
- `readonly bound?: "lower" | "upper"` — Whether the value bounds the physical observable.
<a id="member-route"></a>
- `readonly route?: readonly RecoveryStep[]` — Executed operations in dependency order, including any identification.
<a id="member-confidence"></a>
- `readonly confidence?: EdgeConfidence` — Weakest confidence among the operations that produced the value.

## See Also

[`ExplainOptions`](ExplainOptions.md) · [`explainQuantity`](explainQuantity.md) · [`QuantityExplanation`](QuantityExplanation.md) · [`adjudicationFor`](adjudicationFor.md) · [`ADJUDICATIONS`](ADJUDICATIONS.md) · [`AliasDisposition`](AliasDisposition.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/explain.ts#L53`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/explain.ts#L53)

<!-- END GENERATED -->
