[Universal Physics Tensor Reference](../../index.md) / [dimensional](index.md) / validateTensorTrace

# validateTensorTrace

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/dimensional/tensor-trace.ts:153`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/dimensional/tensor-trace.ts#L153)

**Usage**

```ts
validateTensorTrace(node, options)
```

Validate a `tensor-trace` node.

## Import

```ts
import { validateTensorTrace } from 'universal-physics-tensor';
```

## Details

- Three structural predicates (using the field-equation-helpers pattern):
- 1. **Index variance** — `tensor.indices` must be exactly 2, each      `variance === 'lower'` (rank-2 lower-lower). Error keyword: `"index"`.   2. **Metric variance** — `metric.indices` must be exactly 2, each      `variance === 'upper'` (rank-2 upper-upper inverse form). The metric      must be dimensionless; error keyword: `"dimension"`.   3. **Tensor symmetry** — `tensor.symmetry` must equal the expected      symmetry (default `'symmetric'`). Error keyword: `"symmetry"`.
- Returns the scalar result dimension (`tensor.componentDim`) with an empty `freeIndices` map.
- Errors carry the keywords `"index"`, `"dimension"`, or `"symmetry"` per the field-equation-helpers error-vocabulary convention, so consumer pattern-matching on those strings stays consistent across equation nodes.

## TypeScript Signatures

```ts
function validateTensorTrace(node: TensorTraceNode, options?: TensorTraceOptions): TensorTraceValidationResult
```

## See Also

[`TensorTraceNode`](TensorTraceNode.md) · [`TensorTraceOptions`](TensorTraceOptions.md) · [`TensorTraceValidationResult`](TensorTraceValidationResult.md) · [`TracableTensorNode`](TracableTensorNode.md)

## Reference

- [Public API index](../../../API.md)
- [dimensional category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/dimensional/tensor-trace.ts#L153`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/dimensional/tensor-trace.ts#L153)

<!-- END GENERATED -->
