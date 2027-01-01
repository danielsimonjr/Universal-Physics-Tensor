[Universal Physics Tensor Reference](../../index.md) / [dimensional](index.md) / TranscendentalFn

# TranscendentalFn

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** type · **Entry:** `.` · **Source:** [`src/dimensional/ast-types.ts:55`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/ast-types.ts#L55)

**Usage**

```ts
type TranscendentalFn
```

Elementwise transcendental functions usable in a `transcendental` node. All take a DIMENSIONLESS argument and return a DIMENSIONLESS result. (`sqrt`/`cbrt` are excluded — they produce fractional dimensions.)

## Import

```ts
import type { TranscendentalFn } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
type TranscendentalFn =
  | 'exp'
  | 'ln'
  | 'log2'
  | 'log10'
  | 'sin'
  | 'cos'
  | 'tan'
  | 'sinh'
  | 'cosh'
  | 'tanh';
```

## See Also

[`BianchiResidualNode`](BianchiResidualNode.md) · [`ConservedChargeNode`](ConservedChargeNode.md) · [`CosmologicalConstantNode`](CosmologicalConstantNode.md) · [`CovariantDerivativeNode`](CovariantDerivativeNode.md) · [`CovariantIndex`](CovariantIndex.md) · [`EinsteinFieldEquationNode`](EinsteinFieldEquationNode.md)

## Reference

- [Public API index](../../../API.md)
- [dimensional category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/dimensional/ast-types.ts#L55`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/ast-types.ts#L55)

<!-- END GENERATED -->
