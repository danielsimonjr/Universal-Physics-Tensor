[Universal Physics Tensor Reference](../../index.md) / [numerical](index.md) / MathTSEngine

# MathTSEngine

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** class · **Entry:** `./numerical/mathts-engine` · **Source:** [`src/numerical/mathts-engine.ts:70`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/numerical/mathts-engine.ts#L70)

**Usage**

```ts
new MathTSEngine()
```

`TensorEngine` backed by `@danielsimonjr/mathts-tensor`'s rank-N Tensor. The MathTS packages are required dependencies.

## Import

```ts
import { MathTSEngine } from 'universal-physics-tensor/numerical/mathts-engine';
```

## Details

### TypeScript signatures

```ts
class MathTSEngine
new MathTSEngine(): MathTSEngine
```

## Public Members

<a id="member-name"></a>
- `readonly name: "MathTSEngine"` — *Unverified: no doc comment*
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
<a id="member-forwardgrad"></a>
- `forwardGrad(fn: (x: EngineTensor) => EngineTensor, x: EngineTensor): Promise<ForwardGradResult>` — Forward-mode automatic differentiation via a lazy-imported `@danielsimonjr/mathts-autograd`. Throws `EngineCapabilityError` if that import fails. S1 fix: `fn` is passed UNCHANGED to `autograd.forwardGrad`. The autograd package wraps `x` as a DualTensor internally; MathTSEngine's arithmetic methods (mul/add/sub/scale) must dispatch DualTensor inputs through to mathts-autograd's dual arithmetic — there must be no fn-wrapping at the boundary, which would strip DualTensor instrumentation and silence the AD trace.
<a id="member-reversegrad"></a>
- `reverseGrad(fn: (x: EngineTensor) => EngineTensor, x: EngineTensor, cotangent?: EngineTensor): Promise<ReverseGradResult>` — Reverse-mode automatic differentiation via a lazy-imported `@danielsimonjr/mathts-autograd`. Throws `EngineCapabilityError` if that import fails. S1 fix: `fn` is passed UNCHANGED (see forwardGrad note above). The autograd package wraps `x` as a TapedTensor; MathTSEngine's op methods must dispatch TapedTensor inputs to mathts-autograd's tape arithmetic via `'tape' in arg` branching.

## Reference

- [Public API index](../../../API.md)
- [numerical category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/numerical/mathts-engine.ts#L70`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/numerical/mathts-engine.ts#L70)

<!-- END GENERATED -->
