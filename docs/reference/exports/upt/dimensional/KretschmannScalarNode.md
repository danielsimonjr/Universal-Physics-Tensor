[Universal Physics Tensor Reference](../../index.md) / [dimensional](index.md) / KretschmannScalarNode

# KretschmannScalarNode

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** type · **Entry:** `.` · **Source:** [`src/dimensional/ast-types.ts:192`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/ast-types.ts#L192)

**Usage**

```ts
type KretschmannScalarNode
```

AST node for the Kretschmann scalar K = R_{ρσμν} R^{ρσμν}.

## Import

```ts
import type { KretschmannScalarNode } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
type KretschmannScalarNode = CurvatureCompositeNode<'kretschmann-scalar', {
  /** Riemann tensor R^ρ_{σμν}. */
  readonly riemann: RiemannTensorNode;
  /** Metric (both-lower preferred). */
  readonly metric: MetricTensorNode;
}>;
```

## See Also

[`BianchiResidualNode`](BianchiResidualNode.md) · [`ConservedChargeNode`](ConservedChargeNode.md) · [`CosmologicalConstantNode`](CosmologicalConstantNode.md) · [`CovariantDerivativeNode`](CovariantDerivativeNode.md) · [`CovariantIndex`](CovariantIndex.md) · [`EinsteinFieldEquationNode`](EinsteinFieldEquationNode.md)

## Reference

- [Public API index](../../../API.md)
- [dimensional category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/dimensional/ast-types.ts#L192`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/ast-types.ts#L192)

<!-- END GENERATED -->
