[Universal Physics Tensor Reference](../../index.md) / [dimensional](index.md) / FriedmannVariant

# FriedmannVariant

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** type · **Entry:** `.` · **Source:** [`src/dimensional/friedmann-equation.ts:85`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/friedmann-equation.ts#L85)

**Usage**

```ts
type FriedmannVariant
```

Tag for the cosmological regime a `FriedmannEquationNode` represents. Each variant identifies a structural pattern of deviation from canonical FRW; consumers pattern-match on this discriminator to select regime-specific downstream logic.

## Import

```ts
import type { FriedmannVariant } from 'universal-physics-tensor';
```

## Details

- See the module docstring for the per-variant semantics.

### TypeScript signatures

```ts
type FriedmannVariant =
  | 'classical'
  | 'lqc'
  | 'brane'
  | 'dgp'
  | 'massive';
```

## See Also

[`FriedmannEquationNode`](FriedmannEquationNode.md) · [`FriedmannEquationValidationResult`](FriedmannEquationValidationResult.md) · [`validateFriedmannEquation`](validateFriedmannEquation.md) · [`ACCELERATION`](ACCELERATION.md) · [`ACTION`](ACTION.md) · [`add`](add.md)

## Reference

- [Public API index](../../../API.md)
- [dimensional category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/dimensional/friedmann-equation.ts#L85`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/friedmann-equation.ts#L85)

<!-- END GENERATED -->
