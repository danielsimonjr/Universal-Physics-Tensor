[Universal Physics Tensor Reference](../../index.md) / [bridges](index.md) / MissingInputError

# MissingInputError

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** class · **Entry:** `.` · **Source:** [`src/bridges/evaluation-errors.ts:13`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/bridges/evaluation-errors.ts#L13)

**Usage**

```ts
new MissingInputError(id, missing, inputs)
```

A required input is absent. It is not a physically bad value.

## Import

```ts
import { MissingInputError } from 'universal-physics-tensor';
```

## TypeScript Signatures

```ts
class MissingInputError
new MissingInputError(id: string, missing: readonly string[], inputs: readonly string[]): MissingInputError
```

## Public Members

<a id="member-id"></a>
- `readonly id: string` — *Unverified: no doc comment*
<a id="member-missing"></a>
- `readonly missing: readonly string[]` — *Unverified: no doc comment*
<a id="member-inputs"></a>
- `readonly inputs: readonly string[]` — *Unverified: no doc comment*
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
- Source [`src/bridges/evaluation-errors.ts#L13`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/bridges/evaluation-errors.ts#L13)

<!-- END GENERATED -->
