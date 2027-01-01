[Universal Physics Tensor Reference](../../index.md) / [numerical](index.md) / EinsumSpec

# EinsumSpec

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/numerical/tensor-engine.ts:79`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/numerical/tensor-engine.ts#L79)

**Usage**

```ts
interface EinsumSpec
```

The engine-agnostic einsum plan produced by lowering.ts.

## Import

```ts
import type { EinsumSpec } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface EinsumSpec
```

## Public Members

<a id="member-contractions"></a>
- `readonly contractions: readonly EinsumContraction[]` — *Unverified: no doc comment*
<a id="member-free"></a>
- `readonly free: readonly EinsumFreeAxis[]` — *Unverified: no doc comment*

## See Also

[`EinsumContraction`](EinsumContraction.md) · [`EinsumFreeAxis`](EinsumFreeAxis.md) · [`EngineTensor`](EngineTensor.md) · [`ForwardGradResult`](ForwardGradResult.md) · [`hasAutogradSupport`](hasAutogradSupport.md) · [`ReverseGradResult`](ReverseGradResult.md)

## Reference

- [Public API index](../../../API.md)
- [numerical category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/numerical/tensor-engine.ts#L79`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/numerical/tensor-engine.ts#L79)

<!-- END GENERATED -->
