[Universal Physics Tensor Reference](../../index.md) / [numerical](index.md) / EinsumFreeAxis

# EinsumFreeAxis

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/numerical/tensor-engine.ts:72`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/numerical/tensor-engine.ts#L72)

**Usage**

```ts
interface EinsumFreeAxis
```

One surviving (free) index in the einsum output, in output-axis order: the operand and the axis of that operand it comes from. Exported because the public EinsumSpec names it (the surface is closed under type references).

## Import

```ts
import type { EinsumFreeAxis } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface EinsumFreeAxis
```

## Public Members

<a id="member-operand"></a>
- `readonly operand: number` — *Unverified: no doc comment*
<a id="member-axis"></a>
- `readonly axis: number` — *Unverified: no doc comment*

## See Also

[`EinsumContraction`](EinsumContraction.md) · [`EinsumSpec`](EinsumSpec.md) · [`EngineTensor`](EngineTensor.md) · [`ForwardGradResult`](ForwardGradResult.md) · [`hasAutogradSupport`](hasAutogradSupport.md) · [`ReverseGradResult`](ReverseGradResult.md)

## Reference

- [Public API index](../../../API.md)
- [numerical category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/numerical/tensor-engine.ts#L72`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/numerical/tensor-engine.ts#L72)

<!-- END GENERATED -->
