[Universal Physics Tensor Reference](../../index.md) / [dimensional](index.md) / ValidationResult

# ValidationResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/dimensional/validator.ts:125`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/validator.ts#L125)

**Usage**

```ts
interface ValidationResult
```

The result of validating one expression: its verdict, dimension, free indices and violations.

## Import

```ts
import type { ValidationResult } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface ValidationResult
```

## Public Members

<a id="member-ok"></a>
- `ok: boolean` — *Unverified: no doc comment*
<a id="member-inferreddimension"></a>
- `inferredDimension: Dimension | null` — *Unverified: no doc comment*
<a id="member-freeindices"></a>
- `freeIndices: Map<string, { upper: number; lower: number; }>` — Map of free (uncontracted) index labels to their upper/lower counts. Empty for scalar expressions. Populated by tensor-symbol / tensor-product validation (Tasks 5 and 6).
<a id="member-violations"></a>
- `violations: Violation[]` — *Unverified: no doc comment*

## See Also

[`validate`](validate.md) · [`validateEquation`](validateEquation.md) · [`validateInverseMetricPair`](validateInverseMetricPair.md) · [`Violation`](Violation.md)

## Reference

- [Public API index](../../../API.md)
- [dimensional category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/dimensional/validator.ts#L125`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/validator.ts#L125)

<!-- END GENERATED -->
