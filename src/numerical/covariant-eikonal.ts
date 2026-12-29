/**
 * Covariant-eikonal method, used by catalog relation be-37.
 *
 * Provides `evaluateCovariantEikonalNumerical`, which encodes the
 * covariant-eikonal equation
 *
 *   g^μν ∇_μ ∇_ν S = 0
 *
 * via the connection layer (Tasks 2-3 + 12-14 of v0.4.0). The eikonal
 * residual is **0 by construction**: the null wave-covector
 *
 *   k_μ = ∂_μ S = (E, E, 0, 0)   (energy + radial component only)
 *
 * satisfies g^μν k_μ k_ν = 0 identically for the +,−,−,− Schwarzschild
 * metric. No numerical integration is performed for this quantity.
 *
 * `shapiroDelaySec` is computed by **GL4-driven null-geodesic integration**
 * on the canonical (x, p) state in the Schwarzschild spacetime (v0.5.0 Task
 * 12, Phase 2c). The photon propagates from `r = R_far_m` down to
 * `r = R_near_m`; coordinate time at the endpoint minus the flat-space
 * straight-line transit time is returned as the Shapiro delay.
 *
 * For the default radial geometry (impact parameter `b_m = 0`) the
 * integrator reproduces the exact radial delay
 * `(r_s/c) · ln((R_far − r_s)/(R_near − r_s))` (the tortoise coordinate) to
 * 1e-6 relative at the derived step count. The weak-field form
 * `(2GM/c³) · ln(R_far/R_near)` of catalog relation be-37 differs from the
 * exact form by about 8e-7 relative at the solar surface.
 *
 * @see tests/numerical/covariant-eikonal-real.test.ts (Task 12 [U])
 * @see tests/dimensional/covariant-derivative-preview.test.ts (Task 17 [U]/Task 11 [U])
 * @see docs/archive/planning/v0.5.0-Implementation-Plan.md Task 12
 * @module numerical/covariant-eikonal
 * @public
 */

import { findRoot, hermiteInterp } from '@danielsimonjr/mathts-functions';
import { integrateGeodesicGL4 } from './gl4-integrator.js';
import { C_SI } from '../core/constants.js';
import { schwarzschildRadius } from './schwarzschild.js';
import { reconstructNullPr } from './null-ic.js';

// ─── Physical constants (canonical CODATA 2022 + exact-SI definitions) ────
// Imported from src/core/constants.ts (v0.5.1 PC-1 canonicalization).
const c_SI = C_SI;
const c2_SI = c_SI * c_SI;

/**
 * Input parameters for the covariant-eikonal method, used by catalog relation be-37.
 * @public
 */
export interface CovariantEikonalInputs {
  /** Gravitational source mass in kilograms (must be > 0). */
  readonly M_kg: number;
  /** Far-point radius in metres, i.e. the signal origin (must be > 0). */
  readonly R_far_m: number;
  /** Near-point radius in metres, i.e. the signal destination
   *  (must be > 0, ≤ R_far_m, and outside the Schwarzschild horizon). */
  readonly R_near_m: number;
  /**
   * Optional impact parameter `b` in metres for the null geodesic, set by
   * `p_φ = b · c` in the affine-parameter normalization used here
   * (`p_t = −c²`). The ray turns at `r_min² = b² (1 − r_s/r_min)`, about
   * `b − r_s/2`, not at `b`.
   *
   * Default `0`: a radial null geodesic. A non-zero `b` gives the single-leg
   * delay from `R_far` to `R_near`, which does not pass closest approach.
   *
   * The ray must cross `R_near` transversally: `b ≤ R_near`, and the crossing
   * cosine `s = √(1 − b² (1 − r_s/R_near)/R_near²)` must be at least 0.01.
   * Otherwise the call is a RangeError. The two-leg delay through closest
   * approach is the closed form of catalog relation be-37.
   */
  readonly b_m?: number;
  /**
   * Optional GL4 step count. An explicit value is used as given. When the
   * input gives no value, the count is `max(2048, ⌈40 · L / (R_near · s)⌉)`, where `L`
   * is the flat transit length and `s` the crossing cosine. The derived count gives
   * 1e-6 relative on a radial ray (1.0e-7 from 1 AU to the solar surface, at
   * 8562 steps) and 1e-4 with an impact parameter. A derived count above
   * 131072 is a RangeError: pass `steps` explicitly. The cost is linear in
   * the count, of order 10 to 50 µs per step.
   */
  readonly steps?: number;
}

/**
 * Result of `evaluateCovariantEikonalNumerical`.
 * @public
 */
export interface CovariantEikonalResult {
  /**
   * Dimensionless relative residual of the eikonal equation g^μν p_μ p_ν = 0,
   * COMPUTED at the initial wave-covector p_μ (whose radial component is solved
   * by `reconstructNullPr` to make the covector genuinely null at r = R_far).
   *
   * Reported as |g^μν p_μ p_ν| normalized by the sum of the |term| magnitudes
   * (the raw contraction is a near-cancellation of ~1e16-scale terms). A
   * well-constructed null covector yields ~machine-ε, confirming the
   * construction numerically rather than asserting it.
   */
  readonly eikonalResidual: number;

  /**
   * Shapiro coordinate-time delay in seconds, computed via GL4
   * null-geodesic integration on the canonical (x, p) state.
   *
   * For the default radial geometry (`b_m = 0`) this agrees with the exact
   * radial delay `(r_s/c) · ln((R_far − r_s)/(R_near − r_s))` to 1e-6
   * relative at the derived step count.
   */
  readonly shapiroDelaySec: number;

  /**
   * Optional closed-form cross-check value (seconds). Not populated by
   * this evaluator — callers cross-check externally against
   * `evaluateShapiroDelay`.
   */
  readonly closedFormDelaySec?: number;
}

/**
 * The smallest crossing cosine `s = |dr/dτ|/c` at `R_near` that the evaluator
 * accepts. Measured: at s = 0.01 the delay agrees with the quadrature
 * reference to 2.1e-7 (Earth–Mars, 4558 derived steps) and 6.3e-8 (1 AU to
 * the solar surface, 860081 explicit steps). No test measures a smaller s,
 * so the evaluator refuses a smaller s.
 */
const CROSSING_COSINE_MIN = 0.01;
/** Steps per `R_near · s` of flat transit for the derived step count. */
const STEPS_PER_NEAR_SCALE = 40;
/** Floor of the derived step count. */
const MIN_DERIVED_STEPS = 2048;
/** The largest derived step count. Above it the caller passes `steps`. */
const MAX_DERIVED_STEPS = 131072;

/**
 * The step count when `steps` is not given. The GL4 error comes from the
 * region near `R_near`. There, the ray changes over a length `R_near · s`.
 * The count therefore grows with the flat transit over that length. The
 * code does not change an explicit `steps`. A count above `MAX_DERIVED_STEPS` is a RangeError.
 */
function derivedSteps(flatTransit_m: number, R_near_m: number, crossingCosine: number): number {
  const n = Math.max(MIN_DERIVED_STEPS, Math.ceil((STEPS_PER_NEAR_SCALE * flatTransit_m) / (R_near_m * crossingCosine)));
  if (n > MAX_DERIVED_STEPS) {
    throw new RangeError(
      `evaluateCovariantEikonalNumerical: this geometry needs ${n} steps for the stated accuracy, above the derived limit ${MAX_DERIVED_STEPS}. Pass steps explicitly (the cost is linear in steps).`,
    );
  }
  return n;
}

/** Closest approach `r_min` of `r_min² = b² (1 − r_s/r_min)`, by fixed-point iteration. */
function closestApproach(b_m: number, r_s: number): number {
  let r = b_m;
  for (let i = 0; i < 50 && r > r_s; i++) r = b_m * Math.sqrt(1 - r_s / r);
  return r;
}

/**
 * Schwarzschild radius `r_s = 2GM/c²`.
 *
 * Mirrors `tests/fixtures/schwarzschild.ts` (kept private here to avoid
 * a src→tests dependency).
 *
 * @internal
 */
function schwarzschildRs(M_kg: number): number {
  return schwarzschildRadius(M_kg);
}

/**
 * Returns the contravariant Schwarzschild metric closure g^{μν}(x).
 *
 * SI convention with c² on `g_{tt}` — mirrors the test fixture so the
 * coordinate time `t = x^0` carries seconds and `p_t = −c²` produces
 * `dt/dτ ≈ 1` (τ ≈ coord time far from horizon).
 *
 * @internal
 */
function buildGInverseFn(
  M_kg: number,
): (x: ReadonlyArray<number>) => Float64Array {
  const r_s = schwarzschildRs(M_kg);
  return function gInverse(x: ReadonlyArray<number>): Float64Array {
    // v0.9.0 O-1: flat row-major Float64Array(16), gInv[mu*4+nu] = g^{μν}.
    const r = x[1];
    const theta = x[2];
    const f = 1 - r_s / r;
    const sinT = Math.sin(theta);
    const gInv = new Float64Array(16);
    gInv[0 * 4 + 0] = -1 / (f * c2_SI);
    gInv[1 * 4 + 1] = f;
    gInv[2 * 4 + 2] = 1 / (r * r);
    gInv[3 * 4 + 3] = 1 / (r * r * sinT * sinT);
    return gInv;
  };
}

/**
 * Returns ∂_λ g^{μν}(x) as a flat row-major Float64Array(64) with
 * index order `dg[λ*16 + μ*4 + ν]` (v0.9.0 O-1, Decision #1 layout).
 *
 * Only ∂_r and ∂_θ entries are non-zero (static, axisymmetric metric).
 * Sign of `dg[1*16+0*4+0] = ∂_r g^{tt} = +r_s/(r²(1−r_s/r)²c²)` matches the
 * Task 0 fixture fix (positive — incorrectly negative in the v0.5.0
 * pre-Task-3 fixture; reversal would push the photon outward).
 *
 * @internal
 */
function buildDgInverseFn(
  M_kg: number,
): (x: ReadonlyArray<number>) => Float64Array {
  const r_s = schwarzschildRs(M_kg);
  return function dgInverse(x: ReadonlyArray<number>): Float64Array {
    const r = x[1];
    const theta = x[2];
    const sinT = Math.sin(theta);
    const cosT = Math.cos(theta);
    const f = 1 - r_s / r;
    const dg = new Float64Array(64);
    // ∂_r entries (axis 1)
    dg[1 * 16 + 0 * 4 + 0] = r_s / (r * r * f * f * c2_SI);
    dg[1 * 16 + 1 * 4 + 1] = r_s / (r * r);
    dg[1 * 16 + 2 * 4 + 2] = -2 / (r * r * r);
    dg[1 * 16 + 3 * 4 + 3] = -2 / (r * r * r * sinT * sinT);
    // ∂_θ entry (axis 2)
    dg[2 * 16 + 3 * 4 + 3] = (-2 * cosT) / (r * r * sinT * sinT * sinT);
    return dg;
  };
}

/**
 * Covariant-eikonal method, used by catalog relation be-37.
 *
 * Returns:
 *  - `eikonalResidual`: the computed relative residual of g^μν p_μ p_ν on the
 *    null wave-covector (~machine-ε; confirms the null construction).
 *  - `shapiroDelaySec`: GL4-integrated coordinate-time delay relative to
 *    the flat-space straight-line transit, in seconds.
 *
 * **Algorithm — null geodesic in Schwarzschild via GL4.**
 *
 * 1. Schwarzschild radius `r_s = 2GM/c²`. Domain guard `R_near_m > r_s`
 *    (else the photon path crosses the event horizon).
 * 2. Set initial state at `(t=0, r=R_far_m, θ=π/2, φ=0)`. Affine-parameter
 *    normalization `p_t = −c²` → `dt/dτ = 1/(1−r_s/r) ≈ 1` far from the
 *    horizon (τ ≈ coord time). Set `p_θ = 0` (motion confined to equatorial
 *    plane), `p_φ = b_m · c` (Killing-vector angular momentum
 *    corresponding to flat-limit impact parameter `b_m`).
 * 3. Solve `p_r` from the null condition `g^μν p_μ p_ν = 0` at the
 *    initial point, take the negative root (inward motion: `dr/dτ < 0`
 *    since `dr/dτ = g^rr p_r = (1−r_s/r) p_r`).
 * 4. Integrate via `integrateGeodesicGL4` for `tauMax` chosen to overshoot
 *    `r = R_near_m` (safety factor 1.5 on the flat-space transit time).
 * 5. Walk snapshots; find the first index where `r ≤ R_near_m`. Linearly
 *    interpolate `t` between the bracketing snapshots to land exactly on
 *    `r = R_near_m`. Take that `t` as the geodesic coord-time transit.
 * 6. Flat-space reference: for a straight-line null ray with impact
 *    parameter `b`, time to go from `r_far` to `r_near` (single leg, no
 *    closest-approach crossing) is `(√(r_far²−b²) − √(r_near²−b²))/c`.
 *    For `b = 0` (default) this reduces to `(R_far − R_near)/c`.
 * 7. `shapiroDelaySec = t_geodesic − t_flat`.
 *
 * **Sign convention.** Shapiro delay is positive (light slowed by the
 * gravitational potential). A negative result indicates an integration
 * or reference-frame bug.
 *
 * **Impact parameter `b_m`.** Default `0` (radial). The radial delay agrees
 * with the exact form to 1e-6 relative at the derived step count. A
 * non-zero `b_m` must give a transverse crossing of `R_near_m`: `b_m ≤
 * R_near_m` and a crossing cosine of at least 0.01. The ray turns at
 * `r_min ≈ b − r_s/2`, so `b_m = R_near_m` is tangent and is refused.
 *
 * @param inputs - Source mass + far/near radii (+ optional `b_m`, `steps`):
 *   - `M_kg` — gravitational source mass in **kilograms** (SI). Must be a
 *     finite positive number.
 *   - `R_far_m` — origin radial coordinate in **metres** (SI). The signal
 *     start point.
 *   - `R_near_m` — destination radial coordinate in **metres** (SI). Must
 *     satisfy `0 < R_near_m ≤ R_far_m` and `R_near_m > 1.01 · r_s` (stay
 *     comfortably outside the Schwarzschild horizon `r_s = 2GM/c²`).
 *   - `b_m` — optional impact parameter in **metres** (SI). Default `0`
 *     (purely radial geodesic). Non-zero `b_m` needs a transverse
 *     crossing of `R_near_m` (see above).
 *   - `steps` — optional GL4 integrator step count (dimensionless). An
 *     explicit value is used as given. When it is not given, it is derived
 *     from the geometry (see `CovariantEikonalInputs.steps`).
 * @returns `{ eikonalResidual, shapiroDelaySec }`:
 *   - `eikonalResidual` — **dimensionless** relative residual of
 *     `g^μν p_μ p_ν = 0`, computed on the null wave-covector (~machine-ε).
 *   - `shapiroDelaySec` — gravitational-time-delay in **seconds** (SI).
 *     Positive by sign convention (light is slowed in the potential well).
 * @throws RangeError on out-of-domain inputs, on a ray that does not cross
 *   `R_near_m` transversally, and on a derived step count above 131072.
 *
 * @example
 * ```typescript
 * import { evaluateCovariantEikonalNumerical, G_SI, C_SI } from 'universal-physics-tensor';
 *
 * const M_SUN = 1.989e30; // kg
 * // Radial null geodesic: signal from Earth orbit to solar surface
 * const R_far_m = 1.496e11; // ~1 AU
 * const R_near_m = 6.957e8; // ~solar radius
 *
 * const result = await evaluateCovariantEikonalNumerical({
 *   M_kg: M_SUN,
 *   R_far_m,
 *   R_near_m,
 * });
 * // result.eikonalResidual ≈ 1e-16 (computed; confirms the null construction)
 * // result.shapiroDelaySec ≈ 5.29e-5 s (radial, 1 AU to the solar surface)
 * ```
 *
 * @public
 */
export async function evaluateCovariantEikonalNumerical(
  inputs: CovariantEikonalInputs,
): Promise<CovariantEikonalResult> {
  const { M_kg, R_far_m, R_near_m, b_m = 0 } = inputs;

  // ─── Domain guards ──────────────────────────────────────────────────────
  if (!Number.isFinite(M_kg) || M_kg <= 0) {
    throw new RangeError(
      `evaluateCovariantEikonalNumerical: M_kg must be a finite positive number, got ${M_kg}`,
    );
  }
  if (!Number.isFinite(R_far_m) || R_far_m <= 0) {
    throw new RangeError(
      `evaluateCovariantEikonalNumerical: R_far_m must be a finite positive number, got ${R_far_m}`,
    );
  }
  if (!Number.isFinite(R_near_m) || R_near_m <= 0) {
    throw new RangeError(
      `evaluateCovariantEikonalNumerical: R_near_m must be a finite positive number, got ${R_near_m}`,
    );
  }
  if (R_near_m > R_far_m) {
    throw new RangeError(
      `evaluateCovariantEikonalNumerical: R_near_m (${R_near_m}) must be ≤ R_far_m (${R_far_m})`,
    );
  }
  if (!Number.isFinite(b_m) || b_m < 0) {
    throw new RangeError(
      `evaluateCovariantEikonalNumerical: b_m must be a finite non-negative number, got ${b_m}`,
    );
  }
  const r_s = schwarzschildRs(M_kg);
  if (R_near_m <= r_s * 1.01) {
    throw new RangeError(
      `evaluateCovariantEikonalNumerical: R_near_m (${R_near_m}) must be safely outside the Schwarzschild horizon r_s=${r_s}`,
    );
  }
  // Crossing cosine at R_near: s = |dr/dτ|/c = √(1 − b² f(R_near)/R_near²).
  // With p_t = −c² and p_φ = b c, the ray turns at r_min² = b² f(r_min), about
  // b − r_s/2, not at b. A single-leg delay needs a transverse crossing.
  const s2 = 1 - (b_m * b_m * (1 - r_s / R_near_m)) / (R_near_m * R_near_m);
  const crossingCosine = Math.sqrt(Math.max(s2, 0));
  if (b_m > R_near_m || !(crossingCosine >= CROSSING_COSINE_MIN)) {
    throw new RangeError(
      `evaluateCovariantEikonalNumerical: the ray with b_m=${b_m} has its closest approach at r_min≈${closestApproach(b_m, r_s)} m and crosses R_near_m=${R_near_m} with cosine ${crossingCosine}, which is below ${CROSSING_COSINE_MIN} or not a crossing (b_m must also be ≤ R_near_m). A single-leg delay is defined only for a transverse crossing. For the two-leg delay through closest approach, use the closed form of catalog relation be-37.`,
    );
  }

  // ─── Shapiro delay via GL4 null-geodesic integration ────────────────────
  const gInverseFn = buildGInverseFn(M_kg);
  const dgInverseFn = buildDgInverseFn(M_kg);

  // Initial state at (t=0, r=R_far, θ=π/2, φ=0). Equatorial plane (p_θ=0).
  // Affine-parameter normalization: p_t = -c² makes dt/dτ ≈ 1 far from
  // horizon, so τ ≈ coord time t and tauMax can be set in units of seconds.
  const x0: number[] = [0, R_far_m, Math.PI / 2, 0];
  const p_t = -c2_SI;
  const p_phi = b_m * c_SI; // Killing-vector conservation: classical b = p_φ/(|p_t|/c²·c) = p_φ/c.
  const p_theta = 0;

  // Solve null condition g^μν p_μ p_ν = 0 for p_r at the initial point.
  // Delegated to reconstructNullPr (src/numerical/null-ic.ts) so PC-1.5
  // bench harnesses measure the same production arithmetic.
  const gInv0 = gInverseFn(x0);
  let p_r: number;
  try {
    p_r = reconstructNullPr(gInv0, p_t, p_phi);
  } catch (cause) {
    throw new RangeError(
      `evaluateCovariantEikonalNumerical: null condition has no real p_r at R_far=${R_far_m} (impact parameter b=${b_m} too large for this geometry)`,
      { cause },
    );
  }

  const initialState = {
    x: x0,
    p: [p_t, p_r, p_theta, p_phi],
  };

  // ─── Eikonal residual ────────────────────────────────────────────────────
  // The eikonal equation is g^μν ∂_μS ∂_νS = 0; the wave-covector is the
  // geodesic momentum p_μ, with p_r solved by reconstructNullPr so the covector
  // is genuinely null at the initial point. Report the ACTUAL contraction
  // g^μν p_μ p_ν, normalized by the sum of |term| magnitudes to a dimensionless
  // relative residual (the raw value is a near-cancellation of ~1e16-scale
  // terms). This is computed, not asserted: ~machine-ε confirms the null
  // construction rather than the earlier hardcoded 0 on a non-null (E,E,0,0).
  let rawResidual = 0;
  let residualScale = 0;
  for (let mu = 0; mu < 4; mu++) {
    for (let nu = 0; nu < 4; nu++) {
      const term = gInv0[mu * 4 + nu] * initialState.p[mu] * initialState.p[nu];
      rawResidual += term;
      residualScale += Math.abs(term);
    }
  }
  const eikonalResidual = residualScale > 0 ? Math.abs(rawResidual) / residualScale : 0;

  // Choose tauMax to overshoot R_near with safety margin. With p_t = -c²
  // and far from horizon, dr/dτ ≈ -c for b=0 (radial); slightly slower for
  // non-zero b. Flat-space single-leg time = (√(R_far² − b²) − √(R_near² − b²))/c.
  const flatLegFar = Math.sqrt(R_far_m * R_far_m - b_m * b_m);
  const flatLegNear = Math.sqrt(R_near_m * R_near_m - b_m * b_m);
  const t_flat = (flatLegFar - flatLegNear) / c_SI;
  const tauMax = t_flat * 1.5;
  const steps = inputs.steps ?? derivedSteps(flatLegFar - flatLegNear, R_near_m, crossingCosine);

  const snapshots = integrateGeodesicGL4(initialState, {
    steps,
    tauMax,
    gInverseFn,
    dgInverseFn,
    domainMinRadius: r_s * 1.01,
  });

  // Find the first snapshot with r ≤ R_near_m and locate the crossing INSIDE
  // that step with the cubic Hermite interpolant of r(τ) and t(τ), whose
  // derivatives are the 4-velocity v^μ = g^{μν} p_ν the snapshot already
  // carries, by MathTS `findRoot` (Brent, residual stop only). A straight line
  // between the two snapshots is O(h²) in the crossing, and with an impact
  // parameter r(τ) curves by c² b²/r³: at Earth–Mars with b = 5e10 m that line
  // put the crossing about 300 m off, a 1e-6 s excess on a 4e-6 s delay (25 %),
  // independent of the mass. The Hermite crossing is O(h⁴).
  const velocity = (snap: { readonly x: readonly number[]; readonly p: readonly number[] }): number[] => {
    const gInv = gInverseFn(snap.x);
    const v = [0, 0, 0, 0];
    for (let mu = 0; mu < 4; mu++) {
      for (let nu = 0; nu < 4; nu++) v[mu]! += gInv[mu * 4 + nu]! * snap.p[nu]!;
    }
    return v;
  };
  let t_geodesic: number | undefined;
  for (let i = 1; i < snapshots.length; i++) {
    const prev = snapshots[i - 1]!;
    const curr = snapshots[i]!;
    const rPrev = prev.x[1]!;
    const rCurr = curr.x[1]!;
    if (rPrev > R_near_m && rCurr <= R_near_m) {
      const dtau = curr.tau - prev.tau;
      const vPrev = velocity(prev);
      const vCurr = velocity(curr);
      const rAt = (s: number): number => hermiteInterp([0, 1], [rPrev, rCurr], [dtau * vPrev[1]!, dtau * vCurr[1]!], s);
      const sCross =
        rCurr === R_near_m
          ? 1
          : findRoot((s) => rAt(s) - R_near_m, 0, 1, { tol: 1e-15 * R_near_m, xtol: 0, maxIter: 100 });
      t_geodesic = hermiteInterp([0, 1], [prev.x[0]!, curr.x[0]!], [dtau * vPrev[0]!, dtau * vCurr[0]!], sCross);
      break;
    }
  }
  if (t_geodesic === undefined) {
    const rFinal = snapshots[snapshots.length - 1].x[1];
    throw new Error(
      `evaluateCovariantEikonalNumerical: the ray did not cross R_near=${R_near_m} in ${steps} steps (final r=${rFinal}). The crossing guard admitted it, so this is a defect of the evaluator; report it with the inputs.`,
    );
  }

  const shapiroDelaySec = t_geodesic - t_flat;

  return { eikonalResidual, shapiroDelaySec };
}
