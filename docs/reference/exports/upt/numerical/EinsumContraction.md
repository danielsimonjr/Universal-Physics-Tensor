[Universal Physics Tensor Reference](../../index.md) / [numerical](index.md) / EinsumContraction

# EinsumContraction

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/numerical/tensor-engine.ts:63`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/numerical/tensor-engine.ts#L63)

**Usage**

```ts
interface EinsumContraction
```

One contracted index: the two (operand, axis) coordinates that the Einstein summation pairs and sums over. Named by the public EinsumSpec, so it is public too.

## Import

```ts
import type { EinsumContraction } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface EinsumContraction
```

## Public Members

<a id="member-pair"></a>
- `readonly pair: readonly [readonly [number, number], readonly [number, number]]` — *Unverified: no doc comment*

## See Also

[`EinsumFreeAxis`](EinsumFreeAxis.md) · [`EinsumSpec`](EinsumSpec.md) · [`EngineTensor`](EngineTensor.md) · [`ForwardGradResult`](ForwardGradResult.md) · [`hasAutogradSupport`](hasAutogradSupport.md) · [`ReverseGradResult`](ReverseGradResult.md)

## Reference

- [Public API index](../../../API.md)
- [numerical category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/numerical/tensor-engine.ts#L63`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/numerical/tensor-engine.ts#L63)

<!-- END GENERATED -->
