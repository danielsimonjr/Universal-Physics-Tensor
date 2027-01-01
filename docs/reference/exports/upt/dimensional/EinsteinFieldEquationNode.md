[Universal Physics Tensor Reference](../../index.md) / [dimensional](index.md) / EinsteinFieldEquationNode

# EinsteinFieldEquationNode

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/dimensional/ast-types.ts:240`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/ast-types.ts#L240)

**Usage**

```ts
interface EinsteinFieldEquationNode
```

AST node for the Einstein field equation G_μν + Λ g_μν = (8πG/c⁴) T_μν.

## Import

```ts
import type { EinsteinFieldEquationNode } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface EinsteinFieldEquationNode
```

## Public Members

<a id="member-kind"></a>
- `readonly kind: "einstein-equation"` — *Unverified: no doc comment*
<a id="member-lhs"></a>
- `readonly lhs: EinsteinTensorNode` — *Unverified: no doc comment*
<a id="member-cosmological"></a>
- `readonly cosmological: CosmologicalConstantNode | null` — *Unverified: no doc comment*
<a id="member-metric"></a>
- `readonly metric: MetricTensorNode` — *Unverified: no doc comment*
<a id="member-rhs"></a>
- `readonly rhs: StressEnergyTensorNode` — *Unverified: no doc comment*
<a id="member-coupling"></a>
- `readonly coupling: "einstein"` — *Unverified: no doc comment*

## See Also

[`BianchiResidualNode`](BianchiResidualNode.md) · [`ConservedChargeNode`](ConservedChargeNode.md) · [`CosmologicalConstantNode`](CosmologicalConstantNode.md) · [`CovariantDerivativeNode`](CovariantDerivativeNode.md) · [`CovariantIndex`](CovariantIndex.md) · [`EinsteinTensorNode`](EinsteinTensorNode.md)

## Reference

- [Public API index](../../../API.md)
- [dimensional category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/dimensional/ast-types.ts#L240`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/ast-types.ts#L240)

<!-- END GENERATED -->
