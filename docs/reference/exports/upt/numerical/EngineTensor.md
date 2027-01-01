[Universal Physics Tensor Reference](../../index.md) / [numerical](index.md) / EngineTensor

# EngineTensor

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/numerical/tensor-engine.ts:25`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/numerical/tensor-engine.ts#L25)

**Usage**

```ts
interface EngineTensor
```

Opaque rank-N tensor handle. Each engine backs it with its own storage (Float64Array, a MathTS Tensor, a future WASM offset); consumers see only the shape.

## Import

```ts
import type { EngineTensor } from 'universal-physics-tensor';
```

## TypeScript Signatures

```ts
interface EngineTensor
```

## Public Members

<a id="member-shape"></a>
- `readonly shape: readonly number[]` — *Unverified: no doc comment*

## See Also

[`EinsumContraction`](EinsumContraction.md) · [`EinsumFreeAxis`](EinsumFreeAxis.md) · [`EinsumSpec`](EinsumSpec.md) · [`ForwardGradResult`](ForwardGradResult.md) · [`hasAutogradSupport`](hasAutogradSupport.md) · [`ReverseGradResult`](ReverseGradResult.md)

## Reference

- [Public API index](../../../API.md)
- [numerical category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/numerical/tensor-engine.ts#L25`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/numerical/tensor-engine.ts#L25)

<!-- END GENERATED -->
