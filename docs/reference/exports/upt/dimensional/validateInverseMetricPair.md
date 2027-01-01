[Universal Physics Tensor Reference](../../index.md) / [dimensional](index.md) / validateInverseMetricPair

# validateInverseMetricPair

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/dimensional/validator.ts:865`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/validator.ts#L865)

**Usage**

```ts
validateInverseMetricPair(gLower, gUpper)
```

Opt-in symbolic InverseMetricInconsistencyWarning check. Given a lower/upper metric pair, returns a deduplicated (at most one) warning- severity Violation set. Call separately from validate() when both metrics are available.

## Import

```ts
import { validateInverseMetricPair } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
function validateInverseMetricPair(gLower: MetricTensorNode, gUpper: MetricTensorNode): Violation[]
```

## See Also

[`validate`](validate.md) · [`validateEquation`](validateEquation.md) · [`ValidationResult`](ValidationResult.md) · [`Violation`](Violation.md)

## Reference

- [Public API index](../../../API.md)
- [dimensional category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/dimensional/validator.ts#L865`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/validator.ts#L865)

<!-- END GENERATED -->
