[Universal Physics Tensor Reference](../../index.md) / [dimensional](index.md) / CovariantDerivativeNode

# CovariantDerivativeNode

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/dimensional/ast-types.ts:123`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/ast-types.ts#L123)

**Usage**

```ts
interface CovariantDerivativeNode
```

AST node for the covariant derivative ∇_μ of a tensor expression.

## Import

```ts
import type { CovariantDerivativeNode } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface CovariantDerivativeNode
```

## Public Members

<a id="member-kind"></a>
- `readonly kind: "covariant-derivative"` — *Unverified: no doc comment*
<a id="member-of"></a>
- `readonly of: ExprNode` — *Unverified: no doc comment*
<a id="member-wrt"></a>
- `readonly wrt: ExprNode` — *Unverified: no doc comment*
<a id="member-wrtindex"></a>
- `readonly wrtIndex: CovariantIndex` — *Unverified: no doc comment*
<a id="member-glower"></a>
- `readonly gLower: MetricTensorNode` — *Unverified: no doc comment*
<a id="member-ginverse"></a>
- `readonly gInverse: MetricTensorNode` — *Unverified: no doc comment*

## See Also

[`BianchiResidualNode`](BianchiResidualNode.md) · [`ConservedChargeNode`](ConservedChargeNode.md) · [`CosmologicalConstantNode`](CosmologicalConstantNode.md) · [`CovariantIndex`](CovariantIndex.md) · [`EinsteinFieldEquationNode`](EinsteinFieldEquationNode.md) · [`EinsteinTensorNode`](EinsteinTensorNode.md)

## Reference

- [Public API index](../../../API.md)
- [dimensional category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/dimensional/ast-types.ts#L123`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/ast-types.ts#L123)

<!-- END GENERATED -->
