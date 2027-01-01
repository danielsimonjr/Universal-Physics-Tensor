[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / RetrodictionRefusal

# RetrodictionRefusal

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/composition/retrodiction.ts:120`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/retrodiction.ts#L120)

**Usage**

```ts
interface RetrodictionRefusal
```

One refused edge in a retrodiction, with the kind of refusal.

## Import

```ts
import type { RetrodictionRefusal } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface RetrodictionRefusal
```

## Public Members

<a id="member-edge"></a>
- `readonly edge: string` — *Unverified: no doc comment*
<a id="member-kind"></a>
- `readonly kind: "carrier-sign" | "coefficient-unset" | "domain" | "formula"` — `domain`: the validity domain rejected the point. `coefficient-unset`: the edge has no sourced prefactor, whatever the values. `carrier-sign`: the carrier charge and the mobility had opposite signs. `formula`: the relation's formula did not evaluate at the point (a 0/0, say). Four facts, kept apart (AGENTS law 4).
<a id="member-reason"></a>
- `readonly reason: string` — *Unverified: no doc comment*

## See Also

[`RecoveryStep`](RecoveryStep.md) · [`retrodict`](retrodict.md) · [`RetrodictionOptions`](RetrodictionOptions.md) · [`RetrodictionOutcome`](RetrodictionOutcome.md) · [`RetrodictionPrediction`](RetrodictionPrediction.md) · [`RetrodictionReport`](RetrodictionReport.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/retrodiction.ts#L120`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/retrodiction.ts#L120)

<!-- END GENERATED -->
