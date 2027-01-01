[Universal Physics Tensor Reference](../../index.md) / [dimensional](index.md) / TensorTraceValidationResult

# TensorTraceValidationResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/dimensional/tensor-trace.ts:101`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/tensor-trace.ts#L101)

**Usage**

```ts
interface TensorTraceValidationResult
```

Result of validating a `TensorTraceNode`. The trace collapses all free indices — the result is a scalar.

## Import

```ts
import type { TensorTraceValidationResult } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface TensorTraceValidationResult
```

## Public Members

<a id="member-dim"></a>
- `readonly dim: Dimension` — SI dimension of the resulting scalar. Equals `tensor.componentDim`.
<a id="member-freeindices"></a>
- `readonly freeIndices: Map<string, { upper: number; lower: number; }>` — Empty free-indices map (trace is rank-0).

## See Also

[`TensorTraceNode`](TensorTraceNode.md) · [`TensorTraceOptions`](TensorTraceOptions.md) · [`TracableTensorNode`](TracableTensorNode.md) · [`validateTensorTrace`](validateTensorTrace.md)

## Reference

- [Public API index](../../../API.md)
- [dimensional category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/dimensional/tensor-trace.ts#L101`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/tensor-trace.ts#L101)

<!-- END GENERATED -->
