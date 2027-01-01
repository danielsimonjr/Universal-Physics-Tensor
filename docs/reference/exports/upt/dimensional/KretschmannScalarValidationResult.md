[Universal Physics Tensor Reference](../../index.md) / [dimensional](index.md) / KretschmannScalarValidationResult

# KretschmannScalarValidationResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/dimensional/curvature-invariants.ts:67`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/curvature-invariants.ts#L67)

**Usage**

```ts
interface KretschmannScalarValidationResult
```

Result of validating a KretschmannScalarNode.

## Import

```ts
import type { KretschmannScalarValidationResult } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface KretschmannScalarValidationResult
```

## Public Members

<a id="member-dim"></a>
- `readonly dim: Dimension` — [L⁻⁴] — Kretschmann is Riemann-squared in dimension.
<a id="member-freeindices"></a>
- `readonly freeIndices: Map<string, { upper: number; lower: number; }>` — Empty: K is a scalar (rank-0, all indices contracted).

## See Also

[`validateKretschmannScalar`](validateKretschmannScalar.md) · [`ACCELERATION`](ACCELERATION.md) · [`ACTION`](ACTION.md) · [`add`](add.md) · [`AffineTemperature`](AffineTemperature.md) · [`AmbiguousUnitError`](AmbiguousUnitError.md)

## Reference

- [Public API index](../../../API.md)
- [dimensional category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/dimensional/curvature-invariants.ts#L67`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/curvature-invariants.ts#L67)

<!-- END GENERATED -->
