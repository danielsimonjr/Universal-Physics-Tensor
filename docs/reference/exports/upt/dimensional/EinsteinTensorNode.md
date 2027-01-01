[Universal Physics Tensor Reference](../../index.md) / [dimensional](index.md) / EinsteinTensorNode

# EinsteinTensorNode

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** type · **Entry:** `.` · **Source:** [`src/dimensional/ast-types.ts:156`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/ast-types.ts#L156)

**Usage**

```ts
type EinsteinTensorNode
```

AST node for the Einstein tensor G_μν, built by `einstein`.

## Import

```ts
import type { EinsteinTensorNode } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
type EinsteinTensorNode = CurvatureCompositeNode<'einstein-tensor', {
  /** The Riemann tensor whose contraction yields the inner Ricci R_μν. */
  readonly riemann: RiemannTensorNode;
  /** Lower metric g_μν — supplies the `½ R g_μν` subtraction tensor. */
  readonly gLower: MetricTensorNode;
  /** Upper metric g^μν — supplies the scalar trace `R = g^μν R_μν`. */
  readonly gInverse: MetricTensorNode;
}>;
```

## See Also

[`BianchiResidualNode`](BianchiResidualNode.md) · [`ConservedChargeNode`](ConservedChargeNode.md) · [`CosmologicalConstantNode`](CosmologicalConstantNode.md) · [`CovariantDerivativeNode`](CovariantDerivativeNode.md) · [`CovariantIndex`](CovariantIndex.md) · [`EinsteinFieldEquationNode`](EinsteinFieldEquationNode.md)

## Reference

- [Public API index](../../../API.md)
- [dimensional category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/dimensional/ast-types.ts#L156`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/ast-types.ts#L156)

<!-- END GENERATED -->
