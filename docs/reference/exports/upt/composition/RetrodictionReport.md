[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / RetrodictionReport

# RetrodictionReport

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/composition/retrodiction.ts:157`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/retrodiction.ts#L157)

**Usage**

```ts
interface RetrodictionReport
```

Aggregate report across the swept nodes.

## Import

```ts
import type { RetrodictionReport } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface RetrodictionReport
```

## Public Members

<a id="member-results"></a>
- `readonly results: readonly RetrodictionResult[]` — *Unverified: no doc comment*
<a id="member-checked"></a>
- `readonly checked: number` — Nodes with ≥2 derivations (consistent + inconsistent).
<a id="member-consistent"></a>
- `readonly consistent: number` — *Unverified: no doc comment*
<a id="member-inconsistent"></a>
- `readonly inconsistent: number` — *Unverified: no doc comment*
<a id="member-allconsistent"></a>
- `readonly allConsistent: boolean` — The headline gate: no inconsistent node was found.

## See Also

[`RecoveryStep`](RecoveryStep.md) · [`retrodict`](retrodict.md) · [`RetrodictionOptions`](RetrodictionOptions.md) · [`RetrodictionOutcome`](RetrodictionOutcome.md) · [`RetrodictionPrediction`](RetrodictionPrediction.md) · [`RetrodictionRefusal`](RetrodictionRefusal.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/retrodiction.ts#L157`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/retrodiction.ts#L157)

<!-- END GENERATED -->
