[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / RetrodictionResult

# RetrodictionResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/composition/retrodiction.ts:133`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/retrodiction.ts#L133)

**Usage**

```ts
interface RetrodictionResult
```

The result of retrodicting one node.

## Import

```ts
import type { RetrodictionResult } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface RetrodictionResult
```

## Public Members

<a id="member-target"></a>
- `readonly target: string` — *Unverified: no doc comment*
<a id="member-outcome"></a>
- `readonly outcome: RetrodictionOutcome` — *Unverified: no doc comment*
<a id="member-predictions"></a>
- `readonly predictions: readonly RetrodictionPrediction[]` — Recovered values, one per derivation that fired.
<a id="member-relativespread"></a>
- `readonly relativeSpread: number` — (max − min)/|mean| across predictions; 0 when fewer than two.
<a id="member-tolerance"></a>
- `readonly tolerance: number` — *Unverified: no doc comment*
<a id="member-refusals"></a>
- `readonly refusals?: readonly RetrodictionRefusal[]` — Edges that refused the supplied values. `kind` keeps the refusals apart (AGENTS law 4): `domain`, `carrier-sign` and `formula` are the point (the edge does not fire there); `coefficient-unset` is the edge's own state (no sourced prefactor), whatever the values.
<a id="member-pass"></a>
- `readonly pass: boolean` — `outcome !== 'inconsistent'` — the falsification gate.
<a id="member-referencevalue"></a>
- `readonly referenceValue?: number` — Supplied external value, when scored.
<a id="member-referencerelerror"></a>
- `readonly referenceRelError?: number` — |mean(predictions) − reference| / |reference|, when scored.
<a id="member-referencepass"></a>
- `readonly referencePass?: boolean` — *Unverified: no doc comment*

## See Also

[`RecoveryStep`](RecoveryStep.md) · [`retrodict`](retrodict.md) · [`RetrodictionOptions`](RetrodictionOptions.md) · [`RetrodictionOutcome`](RetrodictionOutcome.md) · [`RetrodictionPrediction`](RetrodictionPrediction.md) · [`RetrodictionRefusal`](RetrodictionRefusal.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/retrodiction.ts#L133`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/retrodiction.ts#L133)

<!-- END GENERATED -->
