[Universal Physics Tensor Reference](../../index.md) / [dimensional](index.md) / validateTimeSymmetryPredicate

# validateTimeSymmetryPredicate

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/dimensional/gauge-field.ts:226`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/dimensional/gauge-field.ts#L226)

**Usage**

```ts
validateTimeSymmetryPredicate(node)
```

Validate a `TimeSymmetryPredicateNode`.

## Import

```ts
import { validateTimeSymmetryPredicate } from 'universal-physics-tensor';
```

## Details

- Four predicates (following the field-equation-helpers pattern):
- 1. **Arrow-of-time tags** — `retarded.arrowOfTime` must be      `'retarded'`; `advanced.arrowOfTime` must be `'advanced'`.   2. **Per-field validity** — both `GaugeFieldNode`s pass      `validateGaugeField`.   3. **Dimension equality** — `retarded.dim` and `advanced.dim`      must match (so the ratio is dimensionless by cancellation).      Uses `validateComponentDimension` from field-equation-helpers.   4. **Epsilon bound** — `epsilon` must be strictly positive and      finite (`epsilon > 0` and `Number.isFinite(epsilon)`).
- Error messages contain `'symmetry'` for arrow-of-time mismatches and `'dimension'` for dim-equality failures (error-keyword discipline shared with EinsteinFieldEquationNode and KleinGordonEquationNode).

## TypeScript Signatures

```ts
function validateTimeSymmetryPredicate(node: TimeSymmetryPredicateNode): TimeSymmetryPredicateValidationResult
```

## See Also

[`ArrowOfTime`](ArrowOfTime.md) · [`GaugeFieldNode`](GaugeFieldNode.md) · [`TimeSymmetryPredicateNode`](TimeSymmetryPredicateNode.md) · [`TimeSymmetryPredicateValidationResult`](TimeSymmetryPredicateValidationResult.md) · [`validateGaugeField`](validateGaugeField.md)

## Reference

- [Public API index](../../../API.md)
- [dimensional category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/dimensional/gauge-field.ts#L226`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/dimensional/gauge-field.ts#L226)

<!-- END GENERATED -->
