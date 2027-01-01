[Universal Physics Tensor Reference](../../index.md) / [dimensional](index.md) / ConservedChargeNode

# ConservedChargeNode

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/dimensional/ast-types.ts:209`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/ast-types.ts#L209)

**Usage**

```ts
interface ConservedChargeNode
```

A conserved charge: a Killing vector contracted with a momentum.

## Import

```ts
import type { ConservedChargeNode } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface ConservedChargeNode
```

## Public Members

<a id="member-kind"></a>
- `readonly kind: "conserved-charge"` — *Unverified: no doc comment*
<a id="member-killing"></a>
- `readonly killing: KillingVectorNode` — The Killing vector ξ^μ (rank-1, upper variance).
<a id="member-momentum"></a>
- `readonly momentum: TensorSymbolNode` — The covariant momentum p_μ (rank-1, lower variance), sharing the Killing vector's index label so ξ^μ p_μ is well-formed.

## See Also

[`BianchiResidualNode`](BianchiResidualNode.md) · [`CosmologicalConstantNode`](CosmologicalConstantNode.md) · [`CovariantDerivativeNode`](CovariantDerivativeNode.md) · [`CovariantIndex`](CovariantIndex.md) · [`EinsteinFieldEquationNode`](EinsteinFieldEquationNode.md) · [`EinsteinTensorNode`](EinsteinTensorNode.md)

## Reference

- [Public API index](../../../API.md)
- [dimensional category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/dimensional/ast-types.ts#L209`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/ast-types.ts#L209)

<!-- END GENERATED -->
