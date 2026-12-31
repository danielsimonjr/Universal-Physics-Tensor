[Universal Physics Tensor Reference](../../index.md) / [dimensional](index.md) / TracableTensorNode

# TracableTensorNode

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/dimensional/tensor-trace.ts:58`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/dimensional/tensor-trace.ts#L58)

**Usage**

```ts
interface TracableTensorNode
```

Minimal interface for rank-2 tensors that can be traced via `TensorTraceNode`. Any rank-2 lower-lower node satisfies this: `TensorSymbolNode` (with `.dim` aliased to `componentDim` by callers), `StressEnergyTensorNode`, or custom rank-2 nodes.

## Import

```ts
import type { TracableTensorNode } from 'universal-physics-tensor';
```

## Details

- Fields:   - `indices`      — Exactly two index slots; each must carry `variance: 'lower'`.   - `componentDim` — SI dimension of a single component of the tensor.   - `symmetry`     — Symmetry tag (`'symmetric'`, `'antisymmetric'`,                      `'none'`, or other string). Checked to be                      `'symmetric'` by `validateTensorTrace`'s default                      predicate (physical stress-energy and Ricci tensors                      are symmetric; caller may override via the options                      argument if tracing a non-symmetric rank-2 tensor).

## TypeScript Signatures

```ts
interface TracableTensorNode
```

## Public Members

<a id="member-indices"></a>
- `readonly indices: readonly { readonly variance: string; }[]` — *Unverified: no doc comment*
<a id="member-componentdim"></a>
- `readonly componentDim: Dimension` — *Unverified: no doc comment*
<a id="member-symmetry"></a>
- `readonly symmetry: string` — *Unverified: no doc comment*

## See Also

[`TensorTraceNode`](TensorTraceNode.md) · [`TensorTraceOptions`](TensorTraceOptions.md) · [`TensorTraceValidationResult`](TensorTraceValidationResult.md) · [`validateTensorTrace`](validateTensorTrace.md)

## Reference

- [Public API index](../../../API.md)
- [dimensional category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/dimensional/tensor-trace.ts#L58`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/dimensional/tensor-trace.ts#L58)

<!-- END GENERATED -->
