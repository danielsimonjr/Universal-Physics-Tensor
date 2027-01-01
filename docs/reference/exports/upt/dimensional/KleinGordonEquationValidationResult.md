[Universal Physics Tensor Reference](../../index.md) / [dimensional](index.md) / KleinGordonEquationValidationResult

# KleinGordonEquationValidationResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/dimensional/klein-gordon-equation.ts:98`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/klein-gordon-equation.ts#L98)

**Usage**

```ts
interface KleinGordonEquationValidationResult
```

Result of validating a `KleinGordonEquationNode`. Mirrors `EinsteinFieldEquationValidationResult` shape.

## Import

```ts
import type { KleinGordonEquationValidationResult } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface KleinGordonEquationValidationResult
```

## Public Members

<a id="member-dim"></a>
- `readonly dim: Dimension` — Composite per-component dim: `[field.dim · L^-2]`.
<a id="member-freeindices"></a>
- `readonly freeIndices: Map<string, { upper: number; lower: number; }>` — Empty free-indices map (rank-0 equation).

## See Also

[`KleinGordonEquationNode`](KleinGordonEquationNode.md) · [`ScalarFieldNode`](ScalarFieldNode.md) · [`validateKleinGordonEquation`](validateKleinGordonEquation.md) · [`ACCELERATION`](ACCELERATION.md) · [`ACTION`](ACTION.md) · [`add`](add.md)

## Reference

- [Public API index](../../../API.md)
- [dimensional category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/dimensional/klein-gordon-equation.ts#L98`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/klein-gordon-equation.ts#L98)

<!-- END GENERATED -->
