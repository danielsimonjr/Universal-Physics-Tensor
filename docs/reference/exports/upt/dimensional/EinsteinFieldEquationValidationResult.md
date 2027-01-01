[Universal Physics Tensor Reference](../../index.md) / [dimensional](index.md) / EinsteinFieldEquationValidationResult

# EinsteinFieldEquationValidationResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/dimensional/einstein-equation.ts:73`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/einstein-equation.ts#L73)

**Usage**

```ts
interface EinsteinFieldEquationValidationResult
```

Result of validating an EinsteinFieldEquationNode.

## Import

```ts
import type { EinsteinFieldEquationValidationResult } from 'universal-physics-tensor';
```

## Details

- The equation as a whole is a rank-2 lower-lower tensor identity, so `freeIndices` carries the same {μ: lower, ν: lower} pair as G_μν and T_μν. `dim` is [L⁻²] — the common per-component dimension of every term.

### TypeScript signatures

```ts
interface EinsteinFieldEquationValidationResult
```

## Public Members

<a id="member-dim"></a>
- `readonly dim: Dimension` — *Unverified: no doc comment*
<a id="member-freeindices"></a>
- `readonly freeIndices: Map<string, { upper: number; lower: number; }>` — *Unverified: no doc comment*

## See Also

[`validateEinsteinFieldEquation`](validateEinsteinFieldEquation.md) · [`ACCELERATION`](ACCELERATION.md) · [`ACTION`](ACTION.md) · [`add`](add.md) · [`AffineTemperature`](AffineTemperature.md) · [`AmbiguousUnitError`](AmbiguousUnitError.md)

## Reference

- [Public API index](../../../API.md)
- [dimensional category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/dimensional/einstein-equation.ts#L73`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/einstein-equation.ts#L73)

<!-- END GENERATED -->
