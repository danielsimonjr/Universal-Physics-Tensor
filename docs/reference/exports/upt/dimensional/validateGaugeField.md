[Universal Physics Tensor Reference](../../index.md) / [dimensional](index.md) / validateGaugeField

# validateGaugeField

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/dimensional/gauge-field.ts:161`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/dimensional/gauge-field.ts#L161)

**Usage**

```ts
validateGaugeField(node)
```

Validate a `GaugeFieldNode`.

## Import

```ts
import { validateGaugeField } from 'universal-physics-tensor';
```

## Details

- Three predicates:   1. `name` must be a non-empty string.   2. `arrowOfTime` must be one of `'retarded'`, `'advanced'`, `'symmetric'`.   3. `dim` must be a valid `Dimension` object (all 7 SI exponents present      as finite numbers).
- Throws `Error` with `'gauge-field'` in the message on any failure.

## TypeScript Signatures

```ts
function validateGaugeField(node: GaugeFieldNode): void
```

## See Also

[`ArrowOfTime`](ArrowOfTime.md) · [`GaugeFieldNode`](GaugeFieldNode.md) · [`TimeSymmetryPredicateNode`](TimeSymmetryPredicateNode.md) · [`TimeSymmetryPredicateValidationResult`](TimeSymmetryPredicateValidationResult.md) · [`validateTimeSymmetryPredicate`](validateTimeSymmetryPredicate.md)

## Reference

- [Public API index](../../../API.md)
- [dimensional category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/dimensional/gauge-field.ts#L161`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/dimensional/gauge-field.ts#L161)

<!-- END GENERATED -->
