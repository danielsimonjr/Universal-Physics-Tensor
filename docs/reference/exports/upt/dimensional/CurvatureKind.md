[Universal Physics Tensor Reference](../../index.md) / [dimensional](index.md) / CurvatureKind

# CurvatureKind

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** type · **Entry:** `.` · **Source:** [`src/dimensional/curvature-composite.ts:37`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/dimensional/curvature-composite.ts#L37)

**Usage**

```ts
type CurvatureKind
```

Discriminants for curvature-composite AST nodes.

## Import

```ts
import type { CurvatureKind } from 'universal-physics-tensor';
```

## Details

- Six curvature primitives:   - `riemann-tensor`     — R^ρ_{σμν}   (rank-4, 1-up 3-down, [L⁻²])   - `ricci-tensor`       — R_{μν}       (rank-2 lower-lower,  [L⁻²])   - `einstein-tensor`    — G_{μν}       (rank-2 lower-lower,  [L⁻²])   - `bianchi-residual`   — B_{λμνρσ}   (rank-5 lower,        [L⁻³])   - `weyl-tensor`        — C^ρ_{σμν}   (rank-4, 1-up 3-down, [L⁻²])   - `kretschmann-scalar` — K            (scalar,              [L⁻⁴])

## TypeScript Signatures

```ts
type CurvatureKind =
  | 'riemann-tensor'
  | 'ricci-tensor'
  | 'einstein-tensor'
  | 'bianchi-residual'
  | 'weyl-tensor'
  | 'kretschmann-scalar';
```

## See Also

[`CurvatureCompositeNode`](CurvatureCompositeNode.md) · [`ACCELERATION`](ACCELERATION.md) · [`ACTION`](ACTION.md) · [`add`](add.md) · [`AffineTemperature`](AffineTemperature.md) · [`AmbiguousUnitError`](AmbiguousUnitError.md)

## Reference

- [Public API index](../../../API.md)
- [dimensional category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/dimensional/curvature-composite.ts#L37`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/dimensional/curvature-composite.ts#L37)

<!-- END GENERATED -->
