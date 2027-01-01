[Universal Physics Tensor Reference](../../index.md) / [bridges](index.md) / NonFiniteInputError

# NonFiniteInputError

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** class · **Entry:** `.` · **Source:** [`src/bridges/evaluation-errors.ts:63`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/bridges/evaluation-errors.ts#L63)

**Usage**

```ts
new NonFiniteInputError(id, key, value)
```

A binding's value is a number that is not finite (`NaN`, `Infinity`, `-Infinity`). It is refused before the domain, so a validity predicate never sees it and a closed form never turns it into an unset result.

## Import

```ts
import { NonFiniteInputError } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
class NonFiniteInputError
new NonFiniteInputError(id: string, key: string, value: number): NonFiniteInputError
```

## Public Members

<a id="member-id"></a>
- `readonly id: string` — *Unverified: no doc comment*
<a id="member-key"></a>
- `readonly key: string` — *Unverified: no doc comment*
<a id="member-value"></a>
- `readonly value: number` — *Unverified: no doc comment*

## See Also

[`ConstantInputError`](ConstantInputError.md) · [`DomainInput`](DomainInput.md) · [`DomainViolation`](DomainViolation.md) · [`DomainViolationError`](DomainViolationError.md) · [`DuplicateInputError`](DuplicateInputError.md) · [`InputTypeError`](InputTypeError.md)

## Reference

- [Public API index](../../../API.md)
- [bridges category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/bridges/evaluation-errors.ts#L63`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/bridges/evaluation-errors.ts#L63)

<!-- END GENERATED -->
