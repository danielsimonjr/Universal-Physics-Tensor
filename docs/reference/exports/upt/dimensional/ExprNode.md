[Universal Physics Tensor Reference](../../index.md) / [dimensional](index.md) / ExprNode

# ExprNode

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** type · **Entry:** `.` · **Source:** [`src/dimensional/ast-types.ts:252`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/ast-types.ts#L252)

**Usage**

```ts
type ExprNode
```

Any node of a dimensional expression: scalar, calculus, tensor, curvature or field-equation.

## Import

```ts
import type { ExprNode } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
type ExprNode =
  | { kind: 'symbol'; name: string; dim: Dimension }
  | { kind: 'op'; op: '+' | '-' | '*' | '/' | '^'; args: ExprNode[] }
  // ∫ integrand d(over); optional lower/upper bounds make it a DEFINITE integral.
  | { kind: 'integral'; over: ExprNode; integrand: ExprNode; lower?: ExprNode; upper?: ExprNode }
  | { kind: 'derivative'; of: ExprNode; wrt: ExprNode }
  // Dirac-δ correlator: ∫δ(x)dx=1 ⟹ [δ(x)]=[x]⁻¹.
  | { kind: 'dirac-delta'; arg: ExprNode }
  // Functional derivative δF/δφ "over" the measure dμ: [δF/δφ]=[F]/([φ]·[μ]).
  | { kind: 'variational-derivative'; functional: ExprNode; field: ExprNode; over: ExprNode }
  // Elementwise transcendental of a DIMENSIONLESS arg → DIMENSIONLESS result.
  | { kind: 'transcendental'; fn: TranscendentalFn; arg: ExprNode }
  // Absolute value |x| — dimension-PRESERVING (unlike the transcendentals).
  | { kind: 'abs'; arg: ExprNode }
  | TensorSymbolNode
  | TensorProductNode
  | MetricTensorNode
  | KroneckerDeltaNode
  | TensorPartialDerivativeNode
  | CovariantDerivativeNode
  | RiemannTensorNode
  | RicciTensorNode
  | EinsteinTensorNode
  | BianchiResidualNode
  | KillingVectorNode
  | ConservedChargeNode
  | StressEnergyTensorNode
  | CosmologicalConstantNode
  | EinsteinFieldEquationNode
  | WeylTensorNode
  | KretschmannScalarNode;
```

## See Also

[`BianchiResidualNode`](BianchiResidualNode.md) · [`ConservedChargeNode`](ConservedChargeNode.md) · [`CosmologicalConstantNode`](CosmologicalConstantNode.md) · [`CovariantDerivativeNode`](CovariantDerivativeNode.md) · [`CovariantIndex`](CovariantIndex.md) · [`EinsteinFieldEquationNode`](EinsteinFieldEquationNode.md)

## Reference

- [Public API index](../../../API.md)
- [dimensional category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/dimensional/ast-types.ts#L252`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/ast-types.ts#L252)

<!-- END GENERATED -->
