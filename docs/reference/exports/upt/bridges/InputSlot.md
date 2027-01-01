[Universal Physics Tensor Reference](../../index.md) / [bridges](index.md) / InputSlot

# InputSlot

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/bridges/input-contract.ts:40`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/bridges/input-contract.ts#L40)

**Usage**

```ts
interface InputSlot
```

One declared input: the key the evaluation reads, and every spelling that binds it.

## Import

```ts
import type { InputSlot } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface InputSlot
```

## Public Members

<a id="member-key"></a>
- `readonly key: string` — *Unverified: no doc comment*
<a id="member-spellings"></a>
- `readonly spellings: readonly string[]` — Spellings that bind this slot as given (the key, its quantity, its source and aliases).
<a id="member-alternates"></a>
- `readonly alternates: readonly ContractAlternate[]` — *Unverified: no doc comment*
<a id="member-optional"></a>
- `readonly optional: boolean` — *Unverified: no doc comment*
<a id="member-readby"></a>
- `readonly readBy: "outputs" | "value"` — `'value'` when the relation's value reads this slot; `'outputs'` when only an extra output does.
<a id="member-listed"></a>
- `readonly listed: boolean` — Listed in a message as one of "the inputs". A constant a caller may override is not.

## See Also

[`ContractAlternate`](ContractAlternate.md) · [`EvaluationWant`](EvaluationWant.md) · [`inputContract`](inputContract.md) · [`InputContract`](InputContract-interface-2.md)

## Reference

- [Public API index](../../../API.md)
- [bridges category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/bridges/input-contract.ts#L40`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/bridges/input-contract.ts#L40)

<!-- END GENERATED -->
