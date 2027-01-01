[Universal Physics Tensor Reference](../../index.md) / [bridges](index.md) / inputContract

# inputContract

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/bridges/input-contract.ts:181`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/bridges/input-contract.ts#L181)

**Usage**

```ts
inputContract(id, slots, elsewhere?)
```

A contract for `id` with `slots`, checked once here: every spelling and alternate binds exactly one slot.

## Import

```ts
import { inputContract } from 'universal-physics-tensor';
```

## Details

- **Throws:** Error when a spelling or an alternate names two slots.

### TypeScript signatures

```ts
function inputContract(id: string, slots: readonly InputSlot[], elsewhere?: Readonly<Record<string, string>>): InputContract
```

## See Also

[`ContractAlternate`](ContractAlternate.md) · [`EvaluationWant`](EvaluationWant.md) · [`InputContract`](InputContract-interface-2.md) · [`InputSlot`](InputSlot.md)

## Reference

- [Public API index](../../../API.md)
- [bridges category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/bridges/input-contract.ts#L181`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/bridges/input-contract.ts#L181)

<!-- END GENERATED -->
