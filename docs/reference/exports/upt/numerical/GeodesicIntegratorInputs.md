[Universal Physics Tensor Reference](../../index.md) / [numerical](index.md) / GeodesicIntegratorInputs

# GeodesicIntegratorInputs

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/numerical/geodesic-integrator.ts:33`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/numerical/geodesic-integrator.ts#L33)

**Usage**

```ts
interface GeodesicIntegratorInputs
```

Input bundle for `integrateGeodesic`.

## Import

```ts
import type { GeodesicIntegratorInputs } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface GeodesicIntegratorInputs
```

## Public Members

<a id="member-christoffelfn"></a>
- `christoffelFn: (x: ReadonlyArray<number>, out?: Float64Array) => Float64Array` — Christoffel-symbol closure.  Maps a 4-coordinate array x^μ to a Float64Array(64) containing Γ^μ_{νρ}(x) in λ-major layout: index (λ, μ, ν) → 16·λ + 4·μ + ν. BR-2 (v0.6.0 Task 2.9): migrated from nested number[][][] to flat Float64Array(64). Consumers call `arr[16*mu + 4*nu + rho]`. The optional `out` buffer lets the integrator pass a reused scratch Float64Array(64) so the hot loop avoids per-call allocation. A function that ignores `out` (e.g. allocates fresh each call) still satisfies this type — the optimization is opt-in.
<a id="member-x0"></a>
- `x0: readonly [number, number, number, number]` — Initial 4-position x^μ(τ₀) = [t, r, θ, φ].
<a id="member-v0"></a>
- `v0: readonly [number, number, number, number]` — Initial 4-velocity dx^μ/dτ at τ₀. I2 fix: for a Schwarzschild radial timelike geodesic starting at coordinate radius r₀, use v0 = [1/√(1 − r_s/r₀), 0, 0, 0] so that g_{μν} u^μ u^ν = −c² holds.  At r₀ = 100·r_s this gives dt/dτ ≈ 1.005, not 1.
<a id="member-taustart"></a>
- `tauStart: number` — Proper-time parameter at the start of integration.
<a id="member-tauend"></a>
- `tauEnd: number` — Proper-time parameter at the end of integration.
<a id="member-steps"></a>
- `steps: number` — Number of fixed RK4 steps.  Must be a positive integer.
<a id="member-domainminradius"></a>
- `domainMinRadius?: number` — E11 fix: explicit domain-validity option in place of the `(christoffelFn as any).r_s` monkey-patch.  If supplied, the integrator throws `NumericalBackendError` when `x0[1] < domainMinRadius` (e.g. for Schwarzschild: caller passes `3 * r_s` to enforce the v0.4.0 domain restriction r ≥ 3·r_Schwarz).

## See Also

[`GeodesicIntegratorResult`](GeodesicIntegratorResult.md) · [`integrateGeodesic`](integrateGeodesic.md) · [`bianchiResidual`](bianchiResidual.md) · [`checkKillingEquation`](checkKillingEquation.md) · [`ChristoffelAccess`](ChristoffelAccess.md) · [`ChristoffelAtFn`](ChristoffelAtFn.md)

## Reference

- [Public API index](../../../API.md)
- [numerical category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/numerical/geodesic-integrator.ts#L33`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/numerical/geodesic-integrator.ts#L33)

<!-- END GENERATED -->
