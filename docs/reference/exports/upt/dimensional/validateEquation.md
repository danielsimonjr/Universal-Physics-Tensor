[Universal Physics Tensor Reference](../../index.md) / [dimensional](index.md) / validateEquation

# validateEquation

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/dimensional/validator.ts:885`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/validator.ts#L885)

**Usage**

```ts
validateEquation(lhs, rhs)
```

Validate an equation `lhs = rhs`: both sides must infer a dimension, the two dimensions must match, and free-index valence must agree (so a tensor = scalar is caught even when units match). Returns the combined `ValidationResult`.

## Import

```ts
import { validateEquation } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
function validateEquation(lhs: ExprNode, rhs: ExprNode): ValidationResult
```

## See Also

[`validate`](validate.md) · [`validateInverseMetricPair`](validateInverseMetricPair.md) · [`ValidationResult`](ValidationResult.md) · [`Violation`](Violation.md)

## Reference

- [Public API index](../../../API.md)
- [dimensional category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/dimensional/validator.ts#L885`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/validator.ts#L885)

<!-- END GENERATED -->
