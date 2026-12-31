[Universal Physics Tensor Reference](../../index.md) / [bridges](index.md) / InputTypeError

# InputTypeError

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** class · **Entry:** `.` · **Source:** [`src/bridges/evaluation-errors.ts:46`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/bridges/evaluation-errors.ts#L46)

**Usage**

```ts
new InputTypeError(id, key, got)
```

A binding's value is not a number. A `TypeError`, as before it was typed.

## Import

```ts
import { InputTypeError } from 'universal-physics-tensor';
```

## TypeScript Signatures

```ts
class InputTypeError
new InputTypeError(id: string, key: string, got: string): InputTypeError
```

## Public Members

<a id="member-id"></a>
- `readonly id: string` — *Unverified: no doc comment*
<a id="member-key"></a>
- `readonly key: string` — *Unverified: no doc comment*
<a id="member-got"></a>
- `readonly got: string` — *Unverified: no doc comment*
<a id="member-name"></a>
- `name: string` — *Unverified: no doc comment*
<a id="member-message"></a>
- `message: string` — *Unverified: no doc comment*
<a id="member-stack"></a>
- `stack?: string` — *Unverified: no doc comment*
<a id="member-cause"></a>
- `cause?: unknown` — *Unverified: no doc comment*

## See Also

[`ConstantInputError`](ConstantInputError.md) · [`DomainInput`](DomainInput.md) · [`DomainViolation`](DomainViolation.md) · [`DomainViolationError`](DomainViolationError.md) · [`DuplicateInputError`](DuplicateInputError.md) · [`MissingInputError`](MissingInputError.md)

## Reference

- [Public API index](../../../API.md)
- [bridges category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/bridges/evaluation-errors.ts#L46`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/bridges/evaluation-errors.ts#L46)

<!-- END GENERATED -->
