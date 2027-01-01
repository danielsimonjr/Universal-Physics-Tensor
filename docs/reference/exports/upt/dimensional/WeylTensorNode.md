[Universal Physics Tensor Reference](../../index.md) / [dimensional](index.md) / WeylTensorNode

# WeylTensorNode

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** type · **Entry:** `.` · **Source:** [`src/dimensional/ast-types.ts:176`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/ast-types.ts#L176)

**Usage**

```ts
type WeylTensorNode
```

The Weyl curvature tensor, the trace-free part of the Riemann tensor.

## Import

```ts
import type { WeylTensorNode } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
type WeylTensorNode = CurvatureCompositeNode<'weyl-tensor', {
  /** Metric g_{μν} (both-lower). Present for numerical lowering consumers. */
  readonly metric: MetricTensorNode;
  /** Contravariant (upper) index ρ. */
  readonly upperIndex: UpperIndex;
  /** Three covariant (lower) indices [σ, μ, ν]. */
  readonly lowerIndices: readonly [CovariantIndex, CovariantIndex, CovariantIndex];
  /** Dimensional signature of each component: [L⁻²], same as Riemann. */
  readonly componentDim: Dimension;
}>;
```

## See Also

[`BianchiResidualNode`](BianchiResidualNode.md) · [`ConservedChargeNode`](ConservedChargeNode.md) · [`CosmologicalConstantNode`](CosmologicalConstantNode.md) · [`CovariantDerivativeNode`](CovariantDerivativeNode.md) · [`CovariantIndex`](CovariantIndex.md) · [`EinsteinFieldEquationNode`](EinsteinFieldEquationNode.md)

## Reference

- [Public API index](../../../API.md)
- [dimensional category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/dimensional/ast-types.ts#L176`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/ast-types.ts#L176)

<!-- END GENERATED -->
