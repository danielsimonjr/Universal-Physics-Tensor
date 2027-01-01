[Universal Physics Tensor Reference](../../index.md) / [numerical](index.md) / integrateGeodesicGL4

# integrateGeodesicGL4

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/numerical/gl4-integrator.ts:294`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/numerical/gl4-integrator.ts#L294)

**Usage**

```ts
integrateGeodesicGL4(initialState, options)
```

GL4 symplectic integrator on the canonical (x, p) geodesic Hamiltonian.

## Import

```ts
import { integrateGeodesicGL4 } from 'universal-physics-tensor';
```

## Details

- H(x, p) = ½ g^{μν}(x) p_μ p_ν
- Each accepted step is MathTS `gaussLegendre4` on the geodesic Hamiltonian. Adaptive step-halving stays here. `onStep` reads that step's `iterations`. with **adaptive step-halving on Picard non-convergence** (Adam+Eve I4, replaces the single-retry R8): if Picard fails at step size h, retry at h/2, h/4, … down to `hMin` (default `h · 1e-9`); throw `GL4ConvergenceError` with a diagnostic message only when h_min is also exhausted.
- Symplecticity (preservation of ω = dp_μ ∧ dx^μ) is a property of the Butcher tableau, not of the inner Picard solver — see Sanz-Serna 1988, Hairer/Lubich/Wanner §II.1. Hamiltonian drift over long integrations is bounded; for non-resonant systems it remains O(h^p) over exponentially long times (`p = 4` for GL4).
- **Domain guard.** If `domainMinRadius` is provided and `initialState.x[1]` (radial coordinate) is below the bound, throws `NumericalBackendError` synchronously with a `/domain/i`-matching message. The mid-trajectory domain crossing is not checked here — callers needing that supply a `gInverseFn` that throws on out-of-domain input.
- **Units.** The integrator is metric-agnostic — units follow the units of the supplied `gInverseFn` and `initialState`. For UPT's canonical SI Schwarzschild applications (the covariant-eikonal method used by catalog relation be-37, and the perihelion method used by catalog relation be-52):
- `initialState.x` — `(t, r, θ, φ)` in **(s, m, rad, rad)** (SI).
- `initialState.p` — covariant 4-momentum `p_μ = g_μν v^ν` in **(J·s, kg·m, kg·m², kg·m²)** under the affine normalization `p_t = −c²` used by `evaluateCovariantEikonalNumerical`.
- `tauMax` — affine-parameter (proper-time for timelike, coordinate- time-like for the null normalization) extent in **seconds** under the covariant-eikonal method's convention (catalog relation be-37); **dimensionless** if the caller chose geometric units. The integrator does not enforce a choice.
- `domainMinRadius` — radial coordinate lower bound in the same length units as `initialState.x[1]` (typically **metres** for SI).
- **Param:** initialState — canonical (x, p) at τ = 0. Units follow the `gInverseFn` convention (see above).
- **Param:** options — see `GL4Options`: - `steps` — positive integer step count (dimensionless). - `tauMax` — positive finite affine-parameter extent (seconds in canonical SI). The integrator runs forward from τ = 0 only. - `gInverseFn(x)[μ*dim + ν]` — inverse metric g^{μν}(x), row-major flat. - `dgInverseFn(x)[λ*dim² + μ*dim + ν]` — ∂_λ g^{μν}(x), flat. - `picardTol` — convergence tolerance (dimensionless, default 1e-12). - `picardMaxIter` — fixed-point iteration cap (dimensionless, default 50). - `hMin` — step-halving floor (same units as `tauMax / steps`). - `domainMinRadius` — radial cutoff (same units as `initialState.x[1]`).
- **Returns:** `steps + 1` snapshots: index `0` is the initial state, index `n` is the state after `n` steps (τ = n · h). Each snapshot carries `tau`, `x`, `p` (and optional `v` = g^{μν} p_ν) in the units chosen above.
- **Throws:** NumericalBackendError if `steps` is not a positive integer, if `tauMax` is not a positive finite number, or if `initialState.x[1] < domainMinRadius`. The two option checks run before any metric evaluation.
- **Throws:** GL4ConvergenceError if Picard fails even after step-halving to h_min. Any other error thrown by `gInverseFn` or `dgInverseFn` (a domain crossing the caller signals by throwing, or a programming error) is rethrown unchanged; it is not halved away.

### TypeScript signatures

```ts
function integrateGeodesicGL4(initialState: GL4State, options: GL4Options): readonly GL4Snapshot[]
```

## See Also

[`GL4Options`](GL4Options.md) · [`GL4Snapshot`](GL4Snapshot.md) · [`GL4State`](GL4State.md) · [`bianchiResidual`](bianchiResidual.md) · [`checkKillingEquation`](checkKillingEquation.md) · [`ChristoffelAccess`](ChristoffelAccess.md)

## Reference

- [Public API index](../../../API.md)
- [numerical category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/numerical/gl4-integrator.ts#L294`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/numerical/gl4-integrator.ts#L294)

<!-- END GENERATED -->
