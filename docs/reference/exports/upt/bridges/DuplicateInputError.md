[Universal Physics Tensor Reference](../../index.md) / [bridges](index.md) / DuplicateInputError

# DuplicateInputError

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** class · **Entry:** `.` · **Source:** [`src/bridges/evaluation-errors.ts:92`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/bridges/evaluation-errors.ts#L92)

**Usage**

```ts
new DuplicateInputError(id, key, spellings)
```

One input is given twice, under two of its spellings (its key, an alias, or an alternate).

## Import

```ts
import { DuplicateInputError } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
class DuplicateInputError
new DuplicateInputError(id: string | undefined, key: string, spellings: readonly [string, string]): DuplicateInputError
```

## Public Members

<a id="member-id"></a>
- `readonly id: string | undefined` — *Unverified: no doc comment*
<a id="member-key"></a>
- `readonly key: string` — *Unverified: no doc comment*
<a id="member-spellings"></a>
- `readonly spellings: readonly [string, string]` — *Unverified: no doc comment*

## See Also

[`ConstantInputError`](ConstantInputError.md) · [`DomainInput`](DomainInput.md) · [`DomainViolation`](DomainViolation.md) · [`DomainViolationError`](DomainViolationError.md) · [`InputTypeError`](InputTypeError.md) · [`MissingInputError`](MissingInputError.md)

## Reference

- [Public API index](../../../API.md)
- [bridges category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/bridges/evaluation-errors.ts#L92`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/bridges/evaluation-errors.ts#L92)

<!-- END GENERATED -->
