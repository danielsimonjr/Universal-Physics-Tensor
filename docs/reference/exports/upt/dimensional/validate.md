[Universal Physics Tensor Reference](../../index.md) / [dimensional](index.md) / validate

# validate

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/dimensional/validator.ts:849`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/validator.ts#L849)

**Usage**

```ts
validate(expr)
```

Validate a single scalar/tensor `ExprNode`: infer its dimension and collect any consistency violations. `ok` is true iff a dimension was inferred and no error-severity violations were raised. The hot path for the whole suite.

## Import

```ts
import { validate } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
function validate(expr: ExprNode): ValidationResult
```

## See Also

[`validateEquation`](validateEquation.md) · [`validateInverseMetricPair`](validateInverseMetricPair.md) · [`ValidationResult`](ValidationResult.md) · [`Violation`](Violation.md)

## Reference

- [Public API index](../../../API.md)
- [dimensional category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/dimensional/validator.ts#L849`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/validator.ts#L849)

<!-- END GENERATED -->
