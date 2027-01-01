[Universal Physics Tensor Reference](../../index.md) / [bridges](index.md) / UnknownInputError

# UnknownInputError

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** class · **Entry:** `.` · **Source:** [`src/bridges/evaluation-errors.ts:28`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/bridges/evaluation-errors.ts#L28)

**Usage**

```ts
new UnknownInputError(id, key, inputs, elsewhere?)
```

A binding names no declared input, alias or alternate of the id.

## Import

```ts
import { UnknownInputError } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
class UnknownInputError
new UnknownInputError(id: string | undefined, key: string, inputs: readonly string[], elsewhere?: string): UnknownInputError
```

## Public Members

<a id="member-id"></a>
- `readonly id: string | undefined` — *Unverified: no doc comment*
<a id="member-key"></a>
- `readonly key: string` — *Unverified: no doc comment*
<a id="member-inputs"></a>
- `readonly inputs: readonly string[]` — *Unverified: no doc comment*
<a id="member-elsewhere"></a>
- `readonly elsewhere?: string` — Where the key is read instead, when the id declares it.

## See Also

[`ConstantInputError`](ConstantInputError.md) · [`DomainInput`](DomainInput.md) · [`DomainViolation`](DomainViolation.md) · [`DomainViolationError`](DomainViolationError.md) · [`DuplicateInputError`](DuplicateInputError.md) · [`InputTypeError`](InputTypeError.md)

## Reference

- [Public API index](../../../API.md)
- [bridges category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/bridges/evaluation-errors.ts#L28`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/bridges/evaluation-errors.ts#L28)

<!-- END GENERATED -->
