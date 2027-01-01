[Universal Physics Tensor Reference](../../index.md) / [bridges](index.md) / DomainViolation

# DomainViolation

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/bridges/evaluation-errors.ts:145`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/bridges/evaluation-errors.ts#L145)

**Usage**

```ts
interface DomainViolation
```

One violated condition of a validity domain. `condition` is the conjunct of the record's `holds` that failed, written with the caller's keys (`T_K >= 0`); `key` and `value` are the first input it reads, and `inputs` every input it reads. A condition that reads no input (a constant check) has `key` `''` and `value` `NaN`. A later range-per-kind change generates the same objects.

## Import

```ts
import type { DomainViolation } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface DomainViolation
```

## Public Members

<a id="member-condition"></a>
- `readonly condition: string` — *Unverified: no doc comment*
<a id="member-key"></a>
- `readonly key: string` — *Unverified: no doc comment*
<a id="member-value"></a>
- `readonly value: number` — *Unverified: no doc comment*
<a id="member-inputs"></a>
- `readonly inputs: readonly DomainInput[]` — *Unverified: no doc comment*

## See Also

[`ConstantInputError`](ConstantInputError.md) · [`DomainInput`](DomainInput.md) · [`DomainViolationError`](DomainViolationError.md) · [`DuplicateInputError`](DuplicateInputError.md) · [`InputTypeError`](InputTypeError.md) · [`MissingInputError`](MissingInputError.md)

## Reference

- [Public API index](../../../API.md)
- [bridges category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/bridges/evaluation-errors.ts#L145`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/bridges/evaluation-errors.ts#L145)

<!-- END GENERATED -->
