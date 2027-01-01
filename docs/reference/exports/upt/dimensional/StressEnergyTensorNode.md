[Universal Physics Tensor Reference](../../index.md) / [dimensional](index.md) / StressEnergyTensorNode

# StressEnergyTensorNode

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/dimensional/ast-types.ts:219`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/ast-types.ts#L219)

**Usage**

```ts
interface StressEnergyTensorNode
```

The symmetric stress-energy tensor T, with its indices and component dimension.

## Import

```ts
import type { StressEnergyTensorNode } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface StressEnergyTensorNode
```

## Public Members

<a id="member-kind"></a>
- `readonly kind: "stress-energy"` — *Unverified: no doc comment*
<a id="member-symbol"></a>
- `readonly symbol: "T"` — *Unverified: no doc comment*
<a id="member-indices"></a>
- `readonly indices: readonly [CovariantIndex, CovariantIndex]` — *Unverified: no doc comment*
<a id="member-symmetry"></a>
- `readonly symmetry: "symmetric"` — *Unverified: no doc comment*
<a id="member-componentdim"></a>
- `readonly componentDim: Dimension` — *Unverified: no doc comment*

## See Also

[`BianchiResidualNode`](BianchiResidualNode.md) · [`ConservedChargeNode`](ConservedChargeNode.md) · [`CosmologicalConstantNode`](CosmologicalConstantNode.md) · [`CovariantDerivativeNode`](CovariantDerivativeNode.md) · [`CovariantIndex`](CovariantIndex.md) · [`EinsteinFieldEquationNode`](EinsteinFieldEquationNode.md)

## Reference

- [Public API index](../../../API.md)
- [dimensional category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/dimensional/ast-types.ts#L219`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/ast-types.ts#L219)

<!-- END GENERATED -->
