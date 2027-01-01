[Universal Physics Tensor Reference](../../index.md) / [numerical](index.md) / ReverseGradResult

# ReverseGradResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/numerical/tensor-engine.ts:99`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/numerical/tensor-engine.ts#L99)

**Usage**

```ts
interface ReverseGradResult
```

Result of a reverse-mode automatic differentiation pass. `value` is f(x); `gradient` is ∂L/∂x for cotangent dL/df (ones-like by default).

## Import

```ts
import type { ReverseGradResult } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface ReverseGradResult
```

## Public Members

<a id="member-value"></a>
- `readonly value: EngineTensor` — *Unverified: no doc comment*
<a id="member-gradient"></a>
- `readonly gradient: EngineTensor` — *Unverified: no doc comment*

## See Also

[`EinsumContraction`](EinsumContraction.md) · [`EinsumFreeAxis`](EinsumFreeAxis.md) · [`EinsumSpec`](EinsumSpec.md) · [`EngineTensor`](EngineTensor.md) · [`ForwardGradResult`](ForwardGradResult.md) · [`hasAutogradSupport`](hasAutogradSupport.md)

## Reference

- [Public API index](../../../API.md)
- [numerical category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/numerical/tensor-engine.ts#L99`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/numerical/tensor-engine.ts#L99)

<!-- END GENERATED -->
