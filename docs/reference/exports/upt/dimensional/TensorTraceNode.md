[Universal Physics Tensor Reference](../../index.md) / [dimensional](index.md) / TensorTraceNode

# TensorTraceNode

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/dimensional/tensor-trace.ts:82`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/dimensional/tensor-trace.ts#L82)

**Usage**

```ts
interface TensorTraceNode
```

AST node for the trace operation `T = g^μν T_μν`.

## Import

```ts
import type { TensorTraceNode } from 'universal-physics-tensor';
```

## Details

- Fields:   - `tensor`  — The rank-2 lower-lower tensor being traced (e.g., `T_μν`).   - `metric`  — The inverse metric `g^μν` (rank-2 upper-upper,                 dimensionless) used for the contraction.
- The resulting scalar has `dim = tensor.componentDim` (the inverse metric is dimensionless, so the trace carries the tensor's component dimension unchanged).

## TypeScript Signatures

```ts
interface TensorTraceNode
```

## Public Members

<a id="member-kind"></a>
- `readonly kind: "tensor-trace"` — Discriminator: 'tensor-trace'.
<a id="member-tensor"></a>
- `readonly tensor: TracableTensorNode` — The rank-2 lower-lower tensor being traced.
<a id="member-metric"></a>
- `readonly metric: MetricTensorNode` — The inverse metric `g^μν` supplying the upper-upper contraction.

## See Also

[`TensorTraceOptions`](TensorTraceOptions.md) · [`TensorTraceValidationResult`](TensorTraceValidationResult.md) · [`TracableTensorNode`](TracableTensorNode.md) · [`validateTensorTrace`](validateTensorTrace.md)

## Reference

- [Public API index](../../../API.md)
- [dimensional category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/dimensional/tensor-trace.ts#L82`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/dimensional/tensor-trace.ts#L82)

<!-- END GENERATED -->
