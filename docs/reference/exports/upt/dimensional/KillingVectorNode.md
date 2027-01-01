[Universal Physics Tensor Reference](../../index.md) / [dimensional](index.md) / KillingVectorNode

# KillingVectorNode

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/dimensional/ast-types.ts:202`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/ast-types.ts#L202)

**Usage**

```ts
interface KillingVectorNode
```

A Killing vector field, with its vector and the metric it preserves.

## Import

```ts
import type { KillingVectorNode } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface KillingVectorNode
```

## Public Members

<a id="member-kind"></a>
- `readonly kind: "killing-vector"` — *Unverified: no doc comment*
<a id="member-vector"></a>
- `readonly vector: TensorSymbolNode` — *Unverified: no doc comment*
<a id="member-metric"></a>
- `readonly metric: MetricTensorNode` — *Unverified: no doc comment*

## See Also

[`BianchiResidualNode`](BianchiResidualNode.md) · [`ConservedChargeNode`](ConservedChargeNode.md) · [`CosmologicalConstantNode`](CosmologicalConstantNode.md) · [`CovariantDerivativeNode`](CovariantDerivativeNode.md) · [`CovariantIndex`](CovariantIndex.md) · [`EinsteinFieldEquationNode`](EinsteinFieldEquationNode.md)

## Reference

- [Public API index](../../../API.md)
- [dimensional category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/dimensional/ast-types.ts#L202`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/ast-types.ts#L202)

<!-- END GENERATED -->
