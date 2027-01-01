[Universal Physics Tensor Reference](../../index.md) / [bridges](index.md) / UnknownInputError

# UnknownInputError

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** class · **Entry:** `.` · **Source:** [`src/bridges/evaluation-errors.ts:28`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/bridges/evaluation-errors.ts#L28)

**Usage**

```ts
new UnknownInputError(id, key, inputs, elsewhere)
```

A binding names no declared input, alias or alternate of the id.

## Import

```ts
import { UnknownInputError } from 'universal-physics-tensor';
```

## TypeScript Signatures

```ts
class UnknownInputError
new UnknownInputError(id: string | undefined, key: string, inputs: readonly string[], elsewhere?: string): UnknownInputError
```

## Public Members

<a id="member-id"></a>
- `readonly id: string` — *Unverified: no doc comment*
<a id="member-key"></a>
- `readonly key: string` — *Unverified: no doc comment*
<a id="member-inputs"></a>
- `readonly inputs: readonly string[]` — *Unverified: no doc comment*
<a id="member-elsewhere"></a>
- `readonly elsewhere?: string` — Where the key is read instead, when the id declares it.
<a id="member-name"></a>
- `name: string` — *Unverified: no doc comment*
<a id="member-message"></a>
- `message: string` — *Unverified: no doc comment*
<a id="member-stack"></a>
- `stack?: string` — *Unverified: no doc comment*
<a id="member-cause"></a>
- `cause?: unknown` — *Unverified: no doc comment*

## See Also

[`ConstantInputError`](ConstantInputError.md) · [`DomainInput`](DomainInput.md) · [`DomainViolation`](DomainViolation.md) · [`DomainViolationError`](DomainViolationError.md) · [`DuplicateInputError`](DuplicateInputError.md) · [`InputTypeError`](InputTypeError.md)

## Reference

- [Public API index](../../../API.md)
- [bridges category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/bridges/evaluation-errors.ts#L28`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/bridges/evaluation-errors.ts#L28)

<!-- END GENERATED -->
