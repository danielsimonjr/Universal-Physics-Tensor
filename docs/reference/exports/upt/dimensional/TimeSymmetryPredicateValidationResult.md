[Universal Physics Tensor Reference](../../index.md) / [dimensional](index.md) / TimeSymmetryPredicateValidationResult

# TimeSymmetryPredicateValidationResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/dimensional/gauge-field.ts:193`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/gauge-field.ts#L193)

**Usage**

```ts
interface TimeSymmetryPredicateValidationResult
```

Result of validating a `TimeSymmetryPredicateNode`.

## Import

```ts
import type { TimeSymmetryPredicateValidationResult } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface TimeSymmetryPredicateValidationResult
```

## Public Members

<a id="member-fielddim"></a>
- `readonly fieldDim: Dimension` — The shared dimension of the retarded and advanced gauge fields. The ratio |A_ret − A_adv| / |A_ret + A_adv| is dimensionless because this dimension cancels.
<a id="member-epsilon"></a>
- `readonly epsilon: number` — The validated epsilon bound (> 0, finite).

## See Also

[`ArrowOfTime`](ArrowOfTime.md) · [`GaugeFieldNode`](GaugeFieldNode.md) · [`TimeSymmetryPredicateNode`](TimeSymmetryPredicateNode.md) · [`validateGaugeField`](validateGaugeField.md) · [`validateTimeSymmetryPredicate`](validateTimeSymmetryPredicate.md)

## Reference

- [Public API index](../../../API.md)
- [dimensional category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/dimensional/gauge-field.ts#L193`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/gauge-field.ts#L193)

<!-- END GENERATED -->
