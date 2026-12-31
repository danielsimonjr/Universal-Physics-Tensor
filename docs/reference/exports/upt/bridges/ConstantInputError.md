[Universal Physics Tensor Reference](../../index.md) / [bridges](index.md) / ConstantInputError

# ConstantInputError

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** class · **Entry:** `.` · **Source:** [`src/bridges/evaluation-errors.ts:83`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/bridges/evaluation-errors.ts#L83)

**Usage**

```ts
new ConstantInputError(key)
```

A binding names π, a registered physical constant or a formula overlay (`G`, `k_B`, `m_p`, …). A constant is never an input: the value would silently replace the constant in the formula. A relation's own declared source may carry such a name (a named default the caller overrides); any other key with that name is refused before the formula is evaluated.

## Import

```ts
import { ConstantInputError } from 'universal-physics-tensor';
```

## TypeScript Signatures

```ts
class ConstantInputError
new ConstantInputError(key: string): ConstantInputError
```

## Public Members

<a id="member-key"></a>
- `readonly key: string` — *Unverified: no doc comment*
<a id="member-name"></a>
- `name: string` — *Unverified: no doc comment*
<a id="member-message"></a>
- `message: string` — *Unverified: no doc comment*
<a id="member-stack"></a>
- `stack?: string` — *Unverified: no doc comment*
<a id="member-cause"></a>
- `cause?: unknown` — *Unverified: no doc comment*

## See Also

[`DomainInput`](DomainInput.md) · [`DomainViolation`](DomainViolation.md) · [`DomainViolationError`](DomainViolationError.md) · [`DuplicateInputError`](DuplicateInputError.md) · [`InputTypeError`](InputTypeError.md) · [`MissingInputError`](MissingInputError.md)

## Reference

- [Public API index](../../../API.md)
- [bridges category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/bridges/evaluation-errors.ts#L83`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/bridges/evaluation-errors.ts#L83)

<!-- END GENERATED -->
