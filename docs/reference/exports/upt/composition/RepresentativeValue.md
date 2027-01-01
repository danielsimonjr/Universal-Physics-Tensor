[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / RepresentativeValue

# RepresentativeValue

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/composition/representative-values.ts:35`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/composition/representative-values.ts#L35)

**Usage**

```ts
interface RepresentativeValue
```

A sourced order-of-magnitude value for one quantity.

## Import

```ts
import type { RepresentativeValue } from 'universal-physics-tensor';
```

## TypeScript Signatures

```ts
interface RepresentativeValue
```

## Public Members

<a id="member-value"></a>
- `readonly value: number` — Order-of-magnitude value in the quantity's SI unit (good to ~1 order).
<a id="member-source"></a>
- `readonly source: string` — Provenance — how the estimate is obtained (a citation or a one-liner).
<a id="member-sigmadecades"></a>
- `readonly sigmaDecades?: number` — The value's stated uncertainty, as a standard deviation in decades of `log10|value|`. Absent means {@link DEFAULT_SIGMA_DECADES}, the table's "good to about one order"; a row states another only with a source for it. The graded magnitude gate (`discovery.ts`, `magnitudeP`) reads it; the verdict threshold does not.

## See Also

[`adjudicationFor`](adjudicationFor.md) · [`ADJUDICATIONS`](ADJUDICATIONS.md) · [`AliasDisposition`](AliasDisposition.md) · [`analyzeUserEquation`](analyzeUserEquation.md) · [`AnalyzeUserEquationOptions`](AnalyzeUserEquationOptions.md) · [`annotateAdjudications`](annotateAdjudications.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/representative-values.ts#L35`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/composition/representative-values.ts#L35)

<!-- END GENERATED -->
