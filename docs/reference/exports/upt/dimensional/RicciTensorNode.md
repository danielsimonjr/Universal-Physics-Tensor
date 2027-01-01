[Universal Physics Tensor Reference](../../index.md) / [dimensional](index.md) / RicciTensorNode

# RicciTensorNode

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** type · **Entry:** `.` · **Source:** [`src/dimensional/ast-types.ts:146`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/ast-types.ts#L146)

**Usage**

```ts
type RicciTensorNode
```

AST node for the Ricci tensor R_μν, built by `ricci`.

## Import

```ts
import type { RicciTensorNode } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
type RicciTensorNode = CurvatureCompositeNode<'ricci-tensor', {
  /** The Riemann tensor, contracted on its upper index and its second lower index: R_μν = R^λ_{μλν}. */
  readonly riemann: RiemannTensorNode;
}>;
```

## See Also

[`BianchiResidualNode`](BianchiResidualNode.md) · [`ConservedChargeNode`](ConservedChargeNode.md) · [`CosmologicalConstantNode`](CosmologicalConstantNode.md) · [`CovariantDerivativeNode`](CovariantDerivativeNode.md) · [`CovariantIndex`](CovariantIndex.md) · [`EinsteinFieldEquationNode`](EinsteinFieldEquationNode.md)

## Reference

- [Public API index](../../../API.md)
- [dimensional category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/dimensional/ast-types.ts#L146`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/ast-types.ts#L146)

<!-- END GENERATED -->
