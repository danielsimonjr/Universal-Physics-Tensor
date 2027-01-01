[Universal Physics Tensor Reference](../../index.md) / [dimensional](index.md) / TensorTraceOptions

# TensorTraceOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/dimensional/tensor-trace.ts:117`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/tensor-trace.ts#L117)

**Usage**

```ts
interface TensorTraceOptions
```

Options for `validateTensorTrace`.

## Import

```ts
import type { TensorTraceOptions } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface TensorTraceOptions
```

## Public Members

<a id="member-expectedtensorsymmetry"></a>
- `readonly expectedTensorSymmetry?: string` — Expected symmetry of the tensor being traced. Defaults to `'symmetric'` (appropriate for T_μν, R_μν, G_μν, etc.). Pass a different value if tracing a non-symmetric rank-2 tensor.

## See Also

[`TensorTraceNode`](TensorTraceNode.md) · [`TensorTraceValidationResult`](TensorTraceValidationResult.md) · [`TracableTensorNode`](TracableTensorNode.md) · [`validateTensorTrace`](validateTensorTrace.md)

## Reference

- [Public API index](../../../API.md)
- [dimensional category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/dimensional/tensor-trace.ts#L117`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/tensor-trace.ts#L117)

<!-- END GENERATED -->
