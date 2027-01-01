[Universal Physics Tensor Reference](../../index.md) / [numerical](index.md) / TensorEngine

# TensorEngine

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/numerical/tensor-engine.ts:106`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/numerical/tensor-engine.ts#L106)

**Usage**

```ts
interface TensorEngine
```

The compute contract. MathTSEngine implements it.

## Import

```ts
import type { TensorEngine } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface TensorEngine
```

## Public Members

<a id="member-name"></a>
- `readonly name: string` — *Unverified: no doc comment*
<a id="member-fromnested"></a>
- `fromNested(data: NestedArray, shape: ReadonlyArray<number>): EngineTensor` — *Unverified: no doc comment*
<a id="member-tonested"></a>
- `toNested(t: EngineTensor): NestedArray` — *Unverified: no doc comment*
<a id="member-einsum"></a>
- `einsum(spec: EinsumSpec, ...operands: EngineTensor[]): EngineTensor` — *Unverified: no doc comment*
<a id="member-matmul"></a>
- `matMul(a: EngineTensor, b: EngineTensor): EngineTensor` — *Unverified: no doc comment*
<a id="member-transpose"></a>
- `transpose(t: EngineTensor, perm?: ReadonlyArray<number>): EngineTensor` — *Unverified: no doc comment*
<a id="member-reshape"></a>
- `reshape(t: EngineTensor, shape: ReadonlyArray<number>): EngineTensor` — *Unverified: no doc comment*
<a id="member-add"></a>
- `add(a: EngineTensor, b: EngineTensor): EngineTensor` — *Unverified: no doc comment*
<a id="member-sub"></a>
- `sub(a: EngineTensor, b: EngineTensor): EngineTensor` — *Unverified: no doc comment*
<a id="member-mul"></a>
- `mul(a: EngineTensor, b: EngineTensor): EngineTensor` — *Unverified: no doc comment*
<a id="member-scale"></a>
- `scale(t: EngineTensor, k: number): EngineTensor` — *Unverified: no doc comment*
<a id="member-identity"></a>
- `identity(n: number): EngineTensor` — *Unverified: no doc comment*
<a id="member-norminf"></a>
- `normInf(t: EngineTensor): number` — *Unverified: no doc comment*
<a id="member-dispose"></a>
- `dispose?(t: EngineTensor): void` — Optional — no-op for pure-JS engines; a future native engine implements real disposal. evaluateNumerical() never relies on it.
<a id="member-forwardgrad"></a>
- `forwardGrad?(fn: (x: EngineTensor) => EngineTensor, x: EngineTensor): Promise<ForwardGradResult>` — Forward-mode AD (Jacobian-vector product). Always Promise-returning for uniform consumer semantics (S6 reconciliation fix — no T | Promise<T> union). Engines without AD support omit this method; call `hasAutogradSupport(engine)` before invoking.
<a id="member-reversegrad"></a>
- `reverseGrad?(fn: (x: EngineTensor) => EngineTensor, x: EngineTensor, cotangent?: EngineTensor): Promise<ReverseGradResult>` — Reverse-mode AD (vector-Jacobian product). `cotangent` defaults to ones-like(value) when omitted. Always Promise-returning (S6). Engines without AD support omit this method; call `hasAutogradSupport(engine)` before invoking.

## See Also

[`EinsumContraction`](EinsumContraction.md) · [`EinsumFreeAxis`](EinsumFreeAxis.md) · [`EinsumSpec`](EinsumSpec.md) · [`EngineTensor`](EngineTensor.md) · [`ForwardGradResult`](ForwardGradResult.md) · [`hasAutogradSupport`](hasAutogradSupport.md)

## Reference

- [Public API index](../../../API.md)
- [numerical category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/numerical/tensor-engine.ts#L106`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/numerical/tensor-engine.ts#L106)

<!-- END GENERATED -->
