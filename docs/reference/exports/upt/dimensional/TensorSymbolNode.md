[Universal Physics Tensor Reference](../../index.md) / [dimensional](index.md) / TensorSymbolNode

# TensorSymbolNode

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/dimensional/ast-types.ts:70`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/dimensional/ast-types.ts#L70)

**Usage**

```ts
interface TensorSymbolNode
```

A named tensor, with its indices, dimension and optional role.

## Import

```ts
import type { TensorSymbolNode } from 'universal-physics-tensor';
```

## TypeScript Signatures

```ts
interface TensorSymbolNode
```

## Public Members

<a id="member-kind"></a>
- `readonly kind: "tensor-symbol"` — *Unverified: no doc comment*
<a id="member-name"></a>
- `readonly name: string` — *Unverified: no doc comment*
<a id="member-indices"></a>
- `readonly indices: readonly TensorIndex[]` — *Unverified: no doc comment*
<a id="member-dim"></a>
- `readonly dim: Dimension` — *Unverified: no doc comment*
<a id="member-role"></a>
- `readonly role?: Role` — Semantic classification (default 'field'). Structural metadata only.
<a id="member-numericalform"></a>
- `readonly numericalForm?: "symbolic" | "numerical-fn" | "grid"` — v0.3.5 numerical pderiv strategy when this is a partial-derivative `of` operand (default 'symbolic').

## See Also

[`BianchiResidualNode`](BianchiResidualNode.md) · [`ConservedChargeNode`](ConservedChargeNode.md) · [`CosmologicalConstantNode`](CosmologicalConstantNode.md) · [`CovariantDerivativeNode`](CovariantDerivativeNode.md) · [`CovariantIndex`](CovariantIndex.md) · [`EinsteinFieldEquationNode`](EinsteinFieldEquationNode.md)

## Reference

- [Public API index](../../../API.md)
- [dimensional category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/dimensional/ast-types.ts#L70`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/dimensional/ast-types.ts#L70)

<!-- END GENERATED -->
