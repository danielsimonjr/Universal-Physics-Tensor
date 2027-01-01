[Universal Physics Tensor Reference](../../index.md) / [dimensional](index.md) / MetricTensorNode

# MetricTensorNode

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/dimensional/ast-types.ts:91`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/ast-types.ts#L91)

**Usage**

```ts
interface MetricTensorNode
```

A metric tensor, with its name, indices, signature and dimension.

## Import

```ts
import type { MetricTensorNode } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface MetricTensorNode
```

## Public Members

<a id="member-kind"></a>
- `readonly kind: "metric-tensor"` — *Unverified: no doc comment*
<a id="member-name"></a>
- `readonly name: string` — *Unverified: no doc comment*
<a id="member-indices"></a>
- `readonly indices: readonly TensorIndex[]` — *Unverified: no doc comment*
<a id="member-signature"></a>
- `readonly signature: string` — *Unverified: no doc comment*
<a id="member-dim"></a>
- `readonly dim: Dimension` — *Unverified: no doc comment*
<a id="member-derivativestrategy"></a>
- `readonly derivativeStrategy?: "computed" | "supplied" | "zero"` — v0.4.0 numerical-lowering hint for ∂g (default 'computed').

## See Also

[`BianchiResidualNode`](BianchiResidualNode.md) · [`ConservedChargeNode`](ConservedChargeNode.md) · [`CosmologicalConstantNode`](CosmologicalConstantNode.md) · [`CovariantDerivativeNode`](CovariantDerivativeNode.md) · [`CovariantIndex`](CovariantIndex.md) · [`EinsteinFieldEquationNode`](EinsteinFieldEquationNode.md)

## Reference

- [Public API index](../../../API.md)
- [dimensional category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/dimensional/ast-types.ts#L91`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/ast-types.ts#L91)

<!-- END GENERATED -->
