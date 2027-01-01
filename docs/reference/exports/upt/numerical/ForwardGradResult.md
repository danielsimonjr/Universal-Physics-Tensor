[Universal Physics Tensor Reference](../../index.md) / [numerical](index.md) / ForwardGradResult

# ForwardGradResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/numerical/tensor-engine.ts:89`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/numerical/tensor-engine.ts#L89)

**Usage**

```ts
interface ForwardGradResult
```

Result of a forward-mode automatic differentiation pass. `value` is f(x); `jacobian` is the Jacobian of f at x (Jvp with tangent 1).

## Import

```ts
import type { ForwardGradResult } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface ForwardGradResult
```

## Public Members

<a id="member-value"></a>
- `readonly value: EngineTensor` — *Unverified: no doc comment*
<a id="member-jacobian"></a>
- `readonly jacobian: EngineTensor` — *Unverified: no doc comment*

## See Also

[`EinsumContraction`](EinsumContraction.md) · [`EinsumFreeAxis`](EinsumFreeAxis.md) · [`EinsumSpec`](EinsumSpec.md) · [`EngineTensor`](EngineTensor.md) · [`hasAutogradSupport`](hasAutogradSupport.md) · [`ReverseGradResult`](ReverseGradResult.md)

## Reference

- [Public API index](../../../API.md)
- [numerical category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/numerical/tensor-engine.ts#L89`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/numerical/tensor-engine.ts#L89)

<!-- END GENERATED -->
