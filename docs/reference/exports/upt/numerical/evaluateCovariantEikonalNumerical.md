[Universal Physics Tensor Reference](../../index.md) / [numerical](index.md) / evaluateCovariantEikonalNumerical

# evaluateCovariantEikonalNumerical

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/numerical/covariant-eikonal.ts:317`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/numerical/covariant-eikonal.ts#L317)

**Usage**

```ts
evaluateCovariantEikonalNumerical(inputs)
```

Covariant-eikonal method, used by catalog relation be-37.

## Import

```ts
import { evaluateCovariantEikonalNumerical } from 'universal-physics-tensor';
```

## Details

- Returns:
- `eikonalResidual`: the computed relative residual of g^μν p_μ p_ν on the null wave-covector (~machine-ε; confirms the null construction).
- `shapiroDelaySec`: GL4-integrated coordinate-time delay relative to the flat-space straight-line transit, in seconds.
- **Algorithm — null geodesic in Schwarzschild via GL4.**
- 1. Schwarzschild radius `r_s = 2GM/c²`. Domain guard `R_near_m > r_s` (else the photon path crosses the event horizon). 2. Set initial state at `(t=0, r=R_far_m, θ=π/2, φ=0)`. Affine-parameter normalization `p_t = −c²` → `dt/dτ = 1/(1−r_s/r) ≈ 1` far from the horizon (τ ≈ coord time). Set `p_θ = 0` (motion confined to equatorial plane), `p_φ = b_m · c` (Killing-vector angular momentum corresponding to flat-limit impact parameter `b_m`). 3. Solve `p_r` from the null condition `g^μν p_μ p_ν = 0` at the initial point, take the negative root (inward motion: `dr/dτ < 0` since `dr/dτ = g^rr p_r = (1−r_s/r) p_r`). 4. Integrate via `integrateGeodesicGL4` for `tauMax` chosen to overshoot `r = R_near_m` (safety factor 1.5 on the flat-space transit time). 5. Walk snapshots; find the first index where `r ≤ R_near_m`. Linearly interpolate `t` between the bracketing snapshots to land exactly on `r = R_near_m`. Take that `t` as the geodesic coord-time transit. 6. Flat-space reference: for a straight-line null ray with impact parameter `b`, time to go from `r_far` to `r_near` (single leg, no closest-approach crossing) is `(√(r_far²−b²) − √(r_near²−b²))/c`. For `b = 0` (default) this reduces to `(R_far − R_near)/c`. 7. `shapiroDelaySec = t_geodesic − t_flat`.
- **Sign convention.** Shapiro delay is positive (light slowed by the gravitational potential). A negative result indicates an integration or reference-frame bug.
- **Impact parameter `b_m`.** Default `0` (radial). The radial delay agrees with the exact form to 1e-6 relative at the derived step count. A non-zero `b_m` must give a transverse crossing of `R_near_m`: `b_m ≤ R_near_m` and a crossing cosine of at least 0.01. The ray turns at `r_min ≈ b − r_s/2`, so `b_m = R_near_m` is tangent and is refused.
- **Param:** inputs - Source mass + far/near radii (+ optional `b_m`, `steps`): - `M_kg` — gravitational source mass in **kilograms** (SI). Must be a finite positive number. - `R_far_m` — origin radial coordinate in **metres** (SI). The signal start point. - `R_near_m` — destination radial coordinate in **metres** (SI). Must satisfy `0 < R_near_m ≤ R_far_m` and `R_near_m > 1.01 · r_s` (stay comfortably outside the Schwarzschild horizon `r_s = 2GM/c²`). - `b_m` — optional impact parameter in **metres** (SI). Default `0` (purely radial geodesic). Non-zero `b_m` needs a transverse crossing of `R_near_m` (see above). - `steps` — optional GL4 integrator step count (dimensionless). An explicit value is used as given. When it is not given, it is derived from the geometry (see `CovariantEikonalInputs.steps`).
- **Returns:** `{ eikonalResidual, shapiroDelaySec }`: - `eikonalResidual` — **dimensionless** relative residual of `g^μν p_μ p_ν = 0`, computed on the null wave-covector (~machine-ε). - `shapiroDelaySec` — gravitational-time-delay in **seconds** (SI). Positive by sign convention (light is slowed in the potential well).
- **Throws:** RangeError on out-of-domain inputs, on a ray that does not cross `R_near_m` transversally, and on a derived step count above 131072.

### TypeScript signatures

```ts
function evaluateCovariantEikonalNumerical(inputs: CovariantEikonalInputs): Promise<CovariantEikonalResult>
```

## Examples

**In[1]:=**
```ts
import { evaluateCovariantEikonalNumerical, G_SI, C_SI } from 'universal-physics-tensor';

const M_SUN = 1.989e30; // kg
// Radial null geodesic: signal from Earth orbit to solar surface
const R_far_m = 1.496e11; // ~1 AU
const R_near_m = 6.957e8; // ~solar radius

const result = await evaluateCovariantEikonalNumerical({
  M_kg: M_SUN,
  R_far_m,
  R_near_m,
});
// result.eikonalResidual ≈ 1e-16 (computed; confirms the null construction)
// result.shapiroDelaySec ≈ 5.29e-5 s (radial, 1 AU to the solar surface)
```
*Not executed during generation.*

## See Also

[`CovariantEikonalInputs`](CovariantEikonalInputs.md) · [`CovariantEikonalResult`](CovariantEikonalResult.md) · [`bianchiResidual`](bianchiResidual.md) · [`checkKillingEquation`](checkKillingEquation.md) · [`ChristoffelAccess`](ChristoffelAccess.md) · [`ChristoffelAtFn`](ChristoffelAtFn.md)

## Reference

- [Public API index](../../../API.md)
- [numerical category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/numerical/covariant-eikonal.ts#L317`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/numerical/covariant-eikonal.ts#L317)

<!-- END GENERATED -->
