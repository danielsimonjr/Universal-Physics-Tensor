[Universal Physics Tensor Reference](../../index.md) / [numerical](index.md) / hasAutogradSupport

# hasAutogradSupport

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/numerical/tensor-engine.ts:169`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/numerical/tensor-engine.ts#L169)

**Usage**

```ts
hasAutogradSupport(engine)
```

Returns `true` iff the engine implements both `forwardGrad` and `reverseGrad`. Use this before invoking AD methods so callers get a clear capability signal rather than a runtime TypeError.

## Import

```ts
import { hasAutogradSupport } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
function hasAutogradSupport(engine: TensorEngine): boolean
```

## Examples

**In[1]:=**
```ts
if (!hasAutogradSupport(engine)) {
  throw new EngineCapabilityError(engine.name, 'forwardGrad');
}
const { value, jacobian } = await engine.forwardGrad!(fn, x);
```
*Not executed during generation.*

## See Also

[`EinsumContraction`](EinsumContraction.md) · [`EinsumFreeAxis`](EinsumFreeAxis.md) · [`EinsumSpec`](EinsumSpec.md) · [`EngineTensor`](EngineTensor.md) · [`ForwardGradResult`](ForwardGradResult.md) · [`ReverseGradResult`](ReverseGradResult.md)

## Reference

- [Public API index](../../../API.md)
- [numerical category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/numerical/tensor-engine.ts#L169`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/numerical/tensor-engine.ts#L169)

<!-- END GENERATED -->
