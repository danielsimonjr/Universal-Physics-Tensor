[Universal Physics Tensor Reference](../../index.md) / [dimensional](index.md) / FriedmannEquationValidationResult

# FriedmannEquationValidationResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/dimensional/friedmann-equation.ts:144`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/friedmann-equation.ts#L144)

**Usage**

```ts
interface FriedmannEquationValidationResult
```

Result of validating a `FriedmannEquationNode`. Mirrors `KleinGordonEquationValidationResult` shape.

## Import

```ts
import type { FriedmannEquationValidationResult } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface FriedmannEquationValidationResult
```

## Public Members

<a id="member-dim"></a>
- `readonly dim: Dimension` — Per-component dim of the equation — `[T^-2]` (H² shape).
<a id="member-freeindices"></a>
- `readonly freeIndices: Map<string, { upper: number; lower: number; }>` — Empty free-indices map (rank-0 equation).
<a id="member-variant"></a>
- `readonly variant: FriedmannVariant` — Echo of the variant tag for downstream pattern-matching.

## See Also

[`FriedmannEquationNode`](FriedmannEquationNode.md) · [`FriedmannVariant`](FriedmannVariant.md) · [`validateFriedmannEquation`](validateFriedmannEquation.md) · [`ACCELERATION`](ACCELERATION.md) · [`ACTION`](ACTION.md) · [`add`](add.md)

## Reference

- [Public API index](../../../API.md)
- [dimensional category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/dimensional/friedmann-equation.ts#L144`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/friedmann-equation.ts#L144)

<!-- END GENERATED -->
