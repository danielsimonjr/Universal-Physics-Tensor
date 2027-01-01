[Universal Physics Tensor Reference](../../index.md) / [numerical](index.md) / FindPerihelionOptions

# FindPerihelionOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/numerical/perihelion-finder.ts:63`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/numerical/perihelion-finder.ts#L63)

**Usage**

```ts
interface FindPerihelionOptions
```

Options for findPerihelion.

## Import

```ts
import type { FindPerihelionOptions } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface FindPerihelionOptions
```

## Public Members

<a id="member-snapshots"></a>
- `readonly snapshots: readonly { readonly tau: number; readonly x: readonly number[]; readonly p: readonly number[]; }[]` — Snapshots produced by `integrateGeodesicGL4` (or any compatible `(τ, x, p)` snapshot stream — only `tau`, `x`, `p` are read).
<a id="member-ginversefn"></a>
- `readonly gInverseFn: (x: readonly number[]) => Float64Array` — Inverse-metric closure (v0.9.0 O-1 flat layout): `gInverseFn(x)[μ*dim + ν] = g^{μν}(x)`, Float64Array(dim²). Used to compute `dr/dτ = g^{rν}(x) p_ν` at each snapshot.
<a id="member-tautolerance"></a>
- `readonly tauTolerance: number` — Polynomial-bisection target tolerance on the cubic-Hermite root — measured as `|P(τ_root)|`, not `|τ − τ_true|`. Precision floor 1e-9 per Adam+Eve I1; tighter values just waste bisections.
<a id="member-radialindex"></a>
- `readonly radialIndex?: number` — Coordinate index used as the "radial" slot. Defaults to 1 ((t, r, θ, φ) convention).

## See Also

[`findPerihelion`](findPerihelion.md) · [`PerihelionResult`](PerihelionResult.md) · [`bianchiResidual`](bianchiResidual.md) · [`checkKillingEquation`](checkKillingEquation.md) · [`ChristoffelAccess`](ChristoffelAccess.md) · [`ChristoffelAtFn`](ChristoffelAtFn.md)

## Reference

- [Public API index](../../../API.md)
- [numerical category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/numerical/perihelion-finder.ts#L63`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/numerical/perihelion-finder.ts#L63)

<!-- END GENERATED -->
