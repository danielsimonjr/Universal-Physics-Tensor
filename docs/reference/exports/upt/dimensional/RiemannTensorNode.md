[Universal Physics Tensor Reference](../../index.md) / [dimensional](index.md) / RiemannTensorNode

# RiemannTensorNode

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** type · **Entry:** `.` · **Source:** [`src/dimensional/ast-types.ts:133`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/ast-types.ts#L133)

**Usage**

```ts
type RiemannTensorNode
```

The Riemann curvature tensor, with one upper and three lower indices.

## Import

```ts
import type { RiemannTensorNode } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
type RiemannTensorNode = CurvatureCompositeNode<'riemann-tensor', {
  readonly upperIndex: UpperIndex;
  readonly lowerIndices: readonly [CovariantIndex, CovariantIndex, CovariantIndex];
  readonly gLower: MetricTensorNode;
  readonly gInverse: MetricTensorNode;
  readonly xCoord: TensorSymbolNode;
}>;
```

## See Also

[`BianchiResidualNode`](BianchiResidualNode.md) · [`ConservedChargeNode`](ConservedChargeNode.md) · [`CosmologicalConstantNode`](CosmologicalConstantNode.md) · [`CovariantDerivativeNode`](CovariantDerivativeNode.md) · [`CovariantIndex`](CovariantIndex.md) · [`EinsteinFieldEquationNode`](EinsteinFieldEquationNode.md)

## Reference

- [Public API index](../../../API.md)
- [dimensional category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/dimensional/ast-types.ts#L133`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/ast-types.ts#L133)

<!-- END GENERATED -->
