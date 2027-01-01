[Universal Physics Tensor Reference](../../index.md) / [numerical](index.md) / CovariantEikonalInputs

# CovariantEikonalInputs

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/numerical/covariant-eikonal.ts:52`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/numerical/covariant-eikonal.ts#L52)

**Usage**

```ts
interface CovariantEikonalInputs
```

Input parameters for the covariant-eikonal method, used by catalog relation be-37.

## Import

```ts
import type { CovariantEikonalInputs } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface CovariantEikonalInputs
```

## Public Members

<a id="member-m-kg"></a>
- `readonly M_kg: number` — Gravitational source mass in kilograms (must be > 0).
<a id="member-r-far-m"></a>
- `readonly R_far_m: number` — Far-point radius in metres, i.e. the signal origin (must be > 0).
<a id="member-r-near-m"></a>
- `readonly R_near_m: number` — Near-point radius in metres, i.e. the signal destination (must be > 0, ≤ R_far_m, and outside the Schwarzschild horizon).
<a id="member-b-m"></a>
- `readonly b_m?: number` — Optional impact parameter `b` in metres for the null geodesic, set by `p_φ = b · c` in the affine-parameter normalization used here (`p_t = −c²`). The ray turns at `r_min² = b² (1 − r_s/r_min)`, about `b − r_s/2`, not at `b`. Default `0`: a radial null geodesic. A non-zero `b` gives the single-leg delay from `R_far` to `R_near`, which does not pass closest approach. The ray must cross `R_near` transversally: `b ≤ R_near`, and the crossing cosine `s = √(1 − b² (1 − r_s/R_near)/R_near²)` must be at least 0.01. Otherwise the call is a RangeError. The two-leg delay through closest approach is the closed form of catalog relation be-37.
<a id="member-steps"></a>
- `readonly steps?: number` — Optional GL4 step count. An explicit value is used as given. When the input gives no value, the count is `max(2048, ⌈40 · L / (R_near · s)⌉)`, where `L` is the flat transit length and `s` the crossing cosine. The derived count gives 1e-6 relative on a radial ray (1.0e-7 from 1 AU to the solar surface, at 8562 steps) and 1e-4 with an impact parameter. A derived count above 131072 is a RangeError: pass `steps` explicitly. The cost is linear in the count, of order 10 to 50 µs per step.

## See Also

[`CovariantEikonalResult`](CovariantEikonalResult.md) · [`evaluateCovariantEikonalNumerical`](evaluateCovariantEikonalNumerical.md) · [`bianchiResidual`](bianchiResidual.md) · [`checkKillingEquation`](checkKillingEquation.md) · [`ChristoffelAccess`](ChristoffelAccess.md) · [`ChristoffelAtFn`](ChristoffelAtFn.md)

## Reference

- [Public API index](../../../API.md)
- [numerical category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/numerical/covariant-eikonal.ts#L52`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/numerical/covariant-eikonal.ts#L52)

<!-- END GENERATED -->
