[Universal Physics Tensor Reference](../../index.md) / [dimensional](index.md) / TensorPartialDerivativeNode

# TensorPartialDerivativeNode

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/dimensional/ast-types.ts:109`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/dimensional/ast-types.ts#L109)

**Usage**

```ts
interface TensorPartialDerivativeNode
```

The partial derivative of an expression, taken on a covariant index.

## Import

```ts
import type { TensorPartialDerivativeNode } from 'universal-physics-tensor';
```

## TypeScript Signatures

```ts
interface TensorPartialDerivativeNode
```

## Public Members

<a id="member-kind"></a>
- `readonly kind: "tensor-partial-derivative"` — *Unverified: no doc comment*
<a id="member-of"></a>
- `readonly of: ExprNode` — *Unverified: no doc comment*
<a id="member-wrt"></a>
- `readonly wrt: ExprNode` — *Unverified: no doc comment*
<a id="member-wrtindex"></a>
- `readonly wrtIndex: CovariantIndex` — *Unverified: no doc comment*

## See Also

[`BianchiResidualNode`](BianchiResidualNode.md) · [`ConservedChargeNode`](ConservedChargeNode.md) · [`CosmologicalConstantNode`](CosmologicalConstantNode.md) · [`CovariantDerivativeNode`](CovariantDerivativeNode.md) · [`CovariantIndex`](CovariantIndex.md) · [`EinsteinFieldEquationNode`](EinsteinFieldEquationNode.md)

## Reference

- [Public API index](../../../API.md)
- [dimensional category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/dimensional/ast-types.ts#L109`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/dimensional/ast-types.ts#L109)

<!-- END GENERATED -->
