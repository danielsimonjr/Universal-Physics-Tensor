[Universal Physics Tensor Reference](../../index.md) / [dimensional](index.md) / BianchiResidualNode

# BianchiResidualNode

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** type · **Entry:** `.` · **Source:** [`src/dimensional/ast-types.ts:170`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/ast-types.ts#L170)

**Usage**

```ts
type BianchiResidualNode
```

AST node for the cyclic second-Bianchi-identity residual, built by `bianchiResidual`.

## Import

```ts
import type { BianchiResidualNode } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
type BianchiResidualNode = CurvatureCompositeNode<'bianchi-residual', {
  /** The Riemann tensor whose cyclic-derivative identity is checked. */
  readonly riemann: RiemannTensorNode;
}>;
```

## See Also

[`ConservedChargeNode`](ConservedChargeNode.md) · [`CosmologicalConstantNode`](CosmologicalConstantNode.md) · [`CovariantDerivativeNode`](CovariantDerivativeNode.md) · [`CovariantIndex`](CovariantIndex.md) · [`EinsteinFieldEquationNode`](EinsteinFieldEquationNode.md) · [`EinsteinTensorNode`](EinsteinTensorNode.md)

## Reference

- [Public API index](../../../API.md)
- [dimensional category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/dimensional/ast-types.ts#L170`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/ast-types.ts#L170)

<!-- END GENERATED -->
