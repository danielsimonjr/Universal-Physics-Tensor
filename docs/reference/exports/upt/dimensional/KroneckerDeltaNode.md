[Universal Physics Tensor Reference](../../index.md) / [dimensional](index.md) / KroneckerDeltaNode

# KroneckerDeltaNode

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/dimensional/ast-types.ts:102`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/ast-types.ts#L102)

**Usage**

```ts
interface KroneckerDeltaNode
```

The Kronecker delta, with its tensor indices and dimension.

## Import

```ts
import type { KroneckerDeltaNode } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface KroneckerDeltaNode
```

## Public Members

<a id="member-kind"></a>
- `readonly kind: "kronecker-delta"` — *Unverified: no doc comment*
<a id="member-indices"></a>
- `readonly indices: readonly TensorIndex[]` — *Unverified: no doc comment*
<a id="member-dim"></a>
- `readonly dim: Dimension` — *Unverified: no doc comment*

## See Also

[`BianchiResidualNode`](BianchiResidualNode.md) · [`ConservedChargeNode`](ConservedChargeNode.md) · [`CosmologicalConstantNode`](CosmologicalConstantNode.md) · [`CovariantDerivativeNode`](CovariantDerivativeNode.md) · [`CovariantIndex`](CovariantIndex.md) · [`EinsteinFieldEquationNode`](EinsteinFieldEquationNode.md)

## Reference

- [Public API index](../../../API.md)
- [dimensional category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/dimensional/ast-types.ts#L102`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/ast-types.ts#L102)

<!-- END GENERATED -->
