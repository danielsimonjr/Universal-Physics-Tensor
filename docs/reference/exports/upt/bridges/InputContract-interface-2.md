[Universal Physics Tensor Reference](../../index.md) / [bridges](index.md) / InputContract

# InputContract

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/bridges/input-contract.ts:56`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/bridges/input-contract.ts#L56)

**Usage**

```ts
interface InputContract
```

The declared inputs of one id.

## Import

```ts
import type { InputContract } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface InputContract
```

## Public Members

<a id="member-id"></a>
- `readonly id: string` — *Unverified: no doc comment*
<a id="member-slots"></a>
- `readonly slots: readonly InputSlot[]` — *Unverified: no doc comment*
<a id="member-elsewhere"></a>
- `readonly elsewhere?: Readonly<Record<string, string>>` — A refused key → the API that reads the key. The refusal names the API.

## See Also

[`ContractAlternate`](ContractAlternate.md) · [`EvaluationWant`](EvaluationWant.md) · [`inputContract`](inputContract.md) · [`InputSlot`](InputSlot.md)

## Reference

- [Public API index](../../../API.md)
- [bridges category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/bridges/input-contract.ts#L56`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/bridges/input-contract.ts#L56)

<!-- END GENERATED -->
