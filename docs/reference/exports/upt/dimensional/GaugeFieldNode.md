[Universal Physics Tensor Reference](../../index.md) / [dimensional](index.md) / GaugeFieldNode

# GaugeFieldNode

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/dimensional/gauge-field.ts:80`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/dimensional/gauge-field.ts#L80)

**Usage**

```ts
interface GaugeFieldNode
```

AST node for an electromagnetic gauge potential A_μ with an explicit arrow-of-time tag.

## Import

```ts
import type { GaugeFieldNode } from 'universal-physics-tensor';
```

## Details

- The `dim` field carries the SI dimension of the gauge field. For the Wheeler-Feynman time-symmetry ratio, the dimension of the numerator and denominator cancel, yielding a dimensionless result — but the `dim` field is required so the validator can confirm that both the retarded and advanced fields in a `TimeSymmetryPredicateNode` share the same dimension (the ratio is well-defined only if they do).
- Canonical SI dim of the magnetic vector potential A_μ:   [A] = V·s/m = kg·m/(A·s²) = { L: 1, M: 1, T: -2, I: -1 }

## TypeScript Signatures

```ts
interface GaugeFieldNode
```

## Public Members

<a id="member-kind"></a>
- `readonly kind: "gauge-field"` — Discriminator: `'gauge-field'`.
<a id="member-name"></a>
- `readonly name: string` — Human-readable field name (e.g., `'A_ret'`, `'A_adv'`, `'A_mu'`).
<a id="member-arrowoftime"></a>
- `readonly arrowOfTime: ArrowOfTime` — Arrow-of-time tag. Documents whether this field was computed using the retarded Green's function, the advanced Green's function, or the symmetric half-half combination.
<a id="member-dim"></a>
- `readonly dim: Dimension` — SI dimension of the gauge field. Both retarded and advanced fields must share the same dimension for the time-symmetry ratio to be well-defined (dimensionless by cancellation).

## See Also

[`ArrowOfTime`](ArrowOfTime.md) · [`TimeSymmetryPredicateNode`](TimeSymmetryPredicateNode.md) · [`TimeSymmetryPredicateValidationResult`](TimeSymmetryPredicateValidationResult.md) · [`validateGaugeField`](validateGaugeField.md) · [`validateTimeSymmetryPredicate`](validateTimeSymmetryPredicate.md)

## Reference

- [Public API index](../../../API.md)
- [dimensional category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/dimensional/gauge-field.ts#L80`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/dimensional/gauge-field.ts#L80)

<!-- END GENERATED -->
