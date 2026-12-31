[Universal Physics Tensor Reference](../../index.md) / [relations](index.md) / Conventions

# Conventions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/relations/types.ts:315`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/relations/types.ts#L315)

**Usage**

```ts
interface Conventions
```

Sign and unit choices a record depends on. Every field is optional, and a field is only meaningful when the record actually depends on that choice.

## Import

```ts
import type { Conventions } from 'universal-physics-tensor';
```

## Details

- Non-emptiness matters downstream: design note §3 requires `conventions` to declare AT LEAST ONE field before `convention-checked` can be derived, because `[].every(…)` is vacuously true and would hand out a free tag.

## TypeScript Signatures

```ts
interface Conventions
```

## Public Members

<a id="member-heatworksign"></a>
- `readonly heatWorkSign?: "Q-W" | "Q+W"` — First law as `dU = Q − W` or `dU = Q + W`.
<a id="member-metricsignature"></a>
- `readonly metricSignature?: "-+++" | "+---"` — *Unverified: no doc comment*
<a id="member-fouriernormalization"></a>
- `readonly fourierNormalization?: "unitary" | "physics" | "none"` — *Unverified: no doc comment*
<a id="member-unitsystem"></a>
- `readonly unitSystem?: "SI" | "gaussian" | "natural"` — *Unverified: no doc comment*
<a id="member-capacitorchargesign"></a>
- `readonly capacitorChargeSign?: "+" | "-"` — *Unverified: no doc comment*

## See Also

[`RelationContract`](RelationContract.md)

## Reference

- [Public API index](../../../API.md)
- [relations category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/relations/types.ts#L315`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/relations/types.ts#L315)

<!-- END GENERATED -->
