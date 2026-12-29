/**
 * The two Phase 0 APPROXIMATION bridges — design note §3, bridges 3 and 4.
 *
 * - `ab-pendulum-linear` — a REGULAR limit. `θ'' + ω0² sin θ = 0` reduces to
 *   `θ'' + ω0² θ = 0` as `θ0 → 0`. The order of the system does not drop, the
 *   error is `O(θ0²)` in the relative period, and the approximation is
 *   NON-UNIFORM in time: a fixed relative period error accumulates phase
 *   without bound. The recorded horizon uses the π/2 phase-drift time.
 * - `ab-damped-massless` — a SINGULAR limit. `m x'' + b x' + k x = 0` reduces
 *   to `b x' + k x = 0` as `m → 0`. The order DROPS from two to one, one
 *   initial condition is lost, and the reduced model cannot satisfy `x'(0)`.
 *   The bound therefore holds only OUTSIDE the boundary layer, `t ≥ 5 m/b`.
 *
 * On the position offset of the singular bridge: `x_full − x_red` is an
 * `O((1 + |v0|) m)` deviation that PERSISTS THROUGHOUT THE OUTER REGION and
 * decays only on the slow time scale `b/k`. It is the matched-asymptotics
 * correction, not a boundary-layer transient, and waiting out the fast mode
 * does not remove it. (Design note §9 YELLOW (5) — "non-vanishing" was the
 * imprecise wording this replaces: the offset does go to zero as `t → ∞`.)
 *
 * @module atlas/oscillators/bridges-limits
 */

import { ellipticK } from '@danielsimonjr/mathts-functions';
import { numberFrom } from '../../core/mathts-read.js';
import { physjsFormalRef } from '../physjs-ref.js';
import { makeRegime, regimeHolds, regimeOverlap } from '../regime.js';
import { MissingHorizonError } from '../types.js';
import type { ApproximationBound, AtlasBridge, RelationContract, Regime } from '../types.js';
import { relationContractOf } from './bridges-exact.js';
import { DAMPING, SPRING_CONSTANT } from './dimensions.js';
import { RELATIVE_PERIOD_NORM } from './norms.js';
import { ACCELERATION, LENGTH, MASS } from '../../dimensional/types.js';

const FAMILY = 'oscillators';
const TEST_FILE = 'tests/atlas/oscillators-limits.test.ts';

/**
 * Build an `ApproximationBound`, rejecting one with no prose horizon.
 *
 * Every `approximation` bridge in this module is constructed through here, so
 * the mandatory-horizon rule of `ApproximationBound` has something that FAILS
 * rather than a comment asking for compliance. `horizonHolds` is mandatory by
 * the type; the prose `horizon` is the field a caller can satisfy with `''`,
 * so it is the one checked at run time. `uniformity: null` is accepted: not
 * yet analysed is a real state, and the refusal lives in `boundPath`.
 *
 * @throws MissingHorizonError if `horizon` is empty or whitespace.
 * @internal
 */
export function makeApproximation(bound: ApproximationBound): ApproximationBound {
  if (bound.horizon.trim() === '') {
    throw new MissingHorizonError(
      'an approximation bound requires a non-empty prose horizon beside horizonHolds',
    );
  }
  return bound;
}

/**
 * The EXACT relative period error of the pendulum at amplitude `theta0`:
 * `(2/π) K(sin(θ0/2)) − 1`, with `K` MathTS `ellipticK`, which takes the
 * PARAMETER `m = k² = sin²(θ0/2)` and evaluates it by the AGM
 * (`K = π / (2·AGM(1, √(1−m)))`, so this is `1/AGM(1, cos(θ0/2)) − 1`).
 *
 * This is the machine form of `ab-pendulum-linear`'s `delta`. It is SHARP —
 * the bound equals the error it bounds — and it is strictly increasing in
 * `|θ0|`, so its value at the edge of a declared amplitude range is the
 * supremum over that range. That last property is what lets the record state
 * one scalar for the whole domain honestly.
 *
 * The series `θ0²/16` is the LEADING TERM of this quantity, not an upper bound
 * on it: at the domain edge `θ0 = 0.5` the series gives `0.0156250` while the
 * exact error is `0.0158525311`, so the series UNDERSTATES by 1.456%. A record
 * that declares the series value is violated at its own boundary.
 *
 * @returns `Infinity` outside `|θ0| < π`, where no finite period error exists.
 * @internal
 */
export function pendulumPeriodErrorAt(params: Readonly<Record<string, number>>): number {
  const { theta0 } = params;
  if (!Number.isFinite(theta0) || Math.abs(theta0) >= Math.PI) return Infinity;
  const m = Math.sin(theta0 / 2) ** 2;
  const k = numberFrom('ellipticK', ellipticK(m));
  return (2 / Math.PI) * k - 1;
}

/**
 * The position-offset bound of `ab-damped-massless` at a point:
 * `(m/b)(|v0| + k |x0|/b)`, a length.
 *
 * Derivation, leading order in the small parameter `ε = m k/b²` with
 * `s = k t/b`: `x_full − x_red ≈ (m/b) e^{−s} [v0 + (k x0/b)(1 − s)]`. The
 * fast term `e^{r_fast t}` has the opposite sign to the slow term and only
 * reduces the magnitude. For `α = v0` and `β = k x0/b`,
 * `sup_{s ≥ 0} |α + β(1 − s)| e^{−s} = |α| + |β|`: the value at `s = 0` is
 * `|α + β|`, and the interior extremum at `s* = 2 + α/β` equals
 * `|β| e^{−s*} ≤ |β|`. So the coefficient of the `k|x0|/b` term is 1.
 * For finite `ε` up to the open edge `1/4` the bound is supported by a grid of
 * the exact two-root solution (`tests/atlas/bound-machine-form.test.ts`), not
 * proven. At `m = 0` the bound is 0, which is exact: the two models agree.
 *
 * @returns `Infinity` when a parameter is missing or not finite, or when
 *   `b ≤ 0`, `k ≤ 0` or `m < 0`.
 * @internal
 */
export function dampedOffsetBoundAt(params: Readonly<Record<string, number>>): number {
  const { m, b, k, x0, v0 } = params;
  if (![m, b, k, x0, v0].every(Number.isFinite)) return Infinity;
  if (b <= 0 || k <= 0 || m < 0) return Infinity;
  return (m / b) * (Math.abs(v0) + (k * Math.abs(x0)) / b);
}

/** Pendulum regime: `θ0 ≤ 0.5 rad`, stated on the dimensionless input. @internal */
const PENDULUM_REGIME: Regime = makeRegime(
  FAMILY,
  [
    { name: 'g', dim: ACCELERATION },
    { name: 'ell', dim: LENGTH },
  ],
  ['theta0'],
  [{ group: 'theta0', op: '<=', bound: 0.5, alias: 'θ0 ≤ 0.5 rad' }],
);

/**
 * Damped-spring regime: overdamped, `m k / b² < 1/4`.
 *
 * The inequality is written on the π-group, not on `ζ = ½ (m k / b²)^(−½)`,
 * which is a derived quantity and not a group (`RegimeInequality` doc).
 * `m k / b² < 1/4` is exactly `ζ > 1`, recorded as the display alias.
 *
 * @internal
 */
const DAMPED_REGIME: Regime = makeRegime(
  FAMILY,
  [
    { name: 'm', dim: MASS },
    { name: 'b', dim: DAMPING },
    { name: 'k', dim: SPRING_CONSTANT },
  ],
  [],
  [{ group: 'm · b^-2 · k', op: '<', bound: 0.25, alias: 'ζ > 1' }],
);

function pendulumHorizonAt(params: Readonly<Record<string, number>>) {
  const { T0, theta0 } = params;
  if (T0 === undefined || theta0 === undefined || !Number.isFinite(T0) || !Number.isFinite(theta0) || theta0 === 0) return null;
  // π/2 of drift is one quarter of the full 2π slip time.
  return { maximum: (4 * T0) / theta0 ** 2 };
}

/**
 * `ab-pendulum-linear` — small-angle pendulum → harmonic spring.
 *
 * `θ0²/16` is the leading term of the exact relative period error
 * `(2/π) K(sin(θ0/2)) − 1`. At `θ0 = 0.2` the residual is `5.744e-6`, which
 * the next series term `11 θ0⁴/3072 = 5.729e-6` accounts for to `1.5e-8`.
 *
 * `delta` is the EXACT error at the edge of the declared range, not that
 * series term. The record previously declared `0.5²/16 = 0.0156250`, which is
 * the series evaluated at `θ0 = 0.5` — and the exact error there is
 * `0.0158525311`, so the declared bound was VIOLATED AT ITS OWN BOUNDARY by
 * 1.456%. A truncated series is an approximation of the error, not a bound on
 * it, and the sign of its omitted tail decides which. Here the tail is
 * positive, so the series sits below what it was asked to cover.
 *
 * @internal
 */
export const AB_PENDULUM_LINEAR: AtlasBridge = {
  id: 'ab-pendulum-linear',
  relation: 'approximation',
  premises: ['model-pendulum'],
  conclusion: 'model-spring',
  transformation: 'sin θ → θ, with x ↔ ℓ θ and ω0² = g/ℓ',
  preserves: ['harmonic frequency ω0 to O(θ0²)', 'energy conservation', 'time-reversal symmetry'],
  doesNotPreserve: ['the amplitude dependence of the period', 'phase over time (the phase drift accumulates)'],
  sideConditions: ['θ0 ≤ 0.5 rad', 'the bound is a PERIOD error and is not uniform in time'],
  bound: makeApproximation({
    // K = 1: the map carries the observable period unchanged (period ↦ period
    // in the relative period norm), so the whole discrepancy sits in delta.
    // Witnessed in tests/atlas/oscillators-limits.test.ts with an x ↦ 2x control.
    K: 1,
    // Sup over `θ0 ≤ 0.5`: the error is strictly increasing in |θ0|, so the
    // edge value IS the supremum. 0.0158525311014... (MathTS ellipticK, by the
    // AGM), independently reproduced by quadrature of the complete elliptic integral.
    delta: pendulumPeriodErrorAt({ theta0: 0.5 }),
    deltaAt: pendulumPeriodErrorAt,
    deltaAtBasis: 'closed-form',
    norm: RELATIVE_PERIOD_NORM,
    domain: 'θ0 ≤ 0.5 rad',
    horizon: 't < 4 T0/θ0² (π/2-drift time)',
    horizonAt: pendulumHorizonAt,
    horizonHolds: (t, params) => {
      const limits = pendulumHorizonAt(params);
      return limits !== null && t < limits.maximum;
    },
    parameterRange: 'θ0 ≤ 0.5 rad',
    limitCharacter: 'regular',
    // A period error. The record says it is not uniform in time, so time is
    // not listed.
    uniformity: ['one period, for θ0 in the stated domain'],
  }),
  regime: PENDULUM_REGIME,
  counterexamples: [
    {
      description:
        'the approximation is non-uniform in time: at θ0 = 0.2 the phase drift reaches π/2 ' +
        'after ~100 cycles, however small the per-cycle error is',
      witness: 'W7b',
    },
  ],
  witnesses: [
    {
      id: 'W7',
      kind: 'numeric',
      test: TEST_FILE,
      tolerance: 'T/T0 − 1 ∈ [0.002505, 0.002507]; residual ∈ [5.70e-6, 5.76e-6] at θ0 = 0.2',
    },
    {
      id: 'W7b',
      kind: 'numeric',
      test: TEST_FILE,
      tolerance: 'cycles to π/2 drift ∈ [99, 101] at θ0 = 0.2',
    },
    {
      id: 'W7c',
      kind: 'numeric',
      test: TEST_FILE,
      tolerance: 'RK4 zero-crossing lag within 0.05° of the elliptic prediction 89.98°',
    },
  ],
  citations: [
    'Landau & Lifshitz, Mechanics §11 (pendulum period as a complete elliptic integral)',
    'Abramowitz & Stegun §17.6 (AGM evaluation of K)',
  ],
  reviewStatus: 'proposed',
  // Milestone 1. The reference is the PhysJS theorem, which imports Physlib's
  // `ClassicalMechanics.SimplePendulum.linearizedEquationOfMotion_iff`. It
  // certifies the TRANSFORMATION (mass mℓ², spring constant mgℓ, ω0² = g/ℓ),
  // not `bound.delta`. Physlib's period results concern `periodFormula`, which
  // its own TODO has not yet tied to the motion. The sanity lemmas instantiate
  // that imported statement. Keyed by `formal/lean/manifest.json`.
  formalRef: physjsFormalRef('ab-pendulum-linear'),
};

/**
 * `ab-damped-massless` — the SINGULAR `m → 0` limit of the damped spring.
 *
 * `deltaAt = (m/b)(|v0| + k|x0|/b)` bounds the position offset outside the boundary
 * layer, and `delta` is its supremum over the declared range rather than its
 * value at one fixture. The lost initial condition is visible in the VELOCITY: inside the
 * layer the reduced model's `x'` is wrong by O(1/m·…), and it is only after
 * `t ≈ 5 m/b` that the fast mode has decayed.
 *
 * @internal
 */
export const AB_DAMPED_MASSLESS: AtlasBridge = {
  id: 'ab-damped-massless',
  relation: 'approximation',
  premises: ['model-damped-spring'],
  conclusion: 'model-first-order',
  transformation: 'm → 0, dropping the m x″ term',
  preserves: ['the slow relaxation rate k/b to O(m)', 'the sign and monotonicity of the decay'],
  doesNotPreserve: [
    'the order of the system (two → one)',
    "the initial condition x'(0), which the reduced model cannot satisfy",
    'the fast mode r ≈ −b/m',
  ],
  sideConditions: [
    'overdamped: m k / b² < 1/4',
    'the bound holds only outside the boundary layer, t ≥ 5 m/b',
  ],
  bound: makeApproximation({
    // K = 1: the map carries the observable x unchanged (x ↦ x in the sup
    // norm), so the whole discrepancy sits in delta. Same convention as the K
    // of norm-transport.ts; witnessed with an x ↦ 2x control in
    // tests/atlas/oscillators-limits.test.ts.
    K: 1,
    // Sup over the DECLARED range, not the fixture. `(m/b)(|v0| + k|x0|/b)`
    // increases in m and |v0|, and the declared range is `m k/b² < 1/4` with
    // `|v0| ≤ 5`; at the witness normalisation `b = k = x0 = 1` that is
    // `m < 1/4`, so the supremum is `0.25·(5 + 1) = 1.5`, approached at the
    // open edge and not attained. delta stays stated at that normalisation:
    // over free b, k and x0 the bound is unbounded. The record once declared
    // `0.012`, a formula frozen at the ONE fixture mass `m = 1e-3` — true
    // error at m = 0.24 is 5.19e-1, forty times that value.
    // KNOWN LOOSENESS (0.47.0 persona re-test, L9 residual; documented, not
    // tightened): for x0 = 1 the measured sup of |x − x_reduced| over the whole
    // declared range (m < 1/4, |v0| ≤ 5, t ≥ 5m/b) is 0.524, at m ≈ 0.21 and
    // v0 = +5, and it does not grow toward critical damping (0.514 at
    // m = 0.249999). So δ = 1.5 holds but is 2.86× loose, and it exceeds the unit
    // signal it bounds. A tighter δ needs a bound with its own basis, not a grid
    // maximum; until then `upt path` withholds the point bound
    // (deltaAtBasis below). Independent check: the persona's
    // checks/recheck_047.py and a 115 × 2 grid over (m, ±5).
    delta: dampedOffsetBoundAt({ m: 0.25, b: 1, k: 1, x0: 1, v0: 5 }),
    deltaAt: dampedOffsetBoundAt,
    // The small parameter of the singular limit is ε = m k/b². The bound is
    // leading order in ε and grid-supported for finite ε; its quality degrades
    // toward ε = 1/4 (sup/bound 0.524/1.26 = 0.42 at m = 0.21, b = k = x0 = 1,
    // v0 = 5, against ≈ 1 as ε → 0). Witness W8b checks it at m = 0.01, where
    // the tolerance 0.06 sits 4.3% above the RK4 error 0.0574. No proof covers
    // finite ε.
    deltaAtBasis: 'numerically-supported',
    norm: 'position error |x − x_reduced| for t ≥ 5 m/b, bounded by (m/b)(|v0| + k|x0|/b); delta is the supremum of this bound formula',
    domain: 't ≥ 5 m/b, overdamped; delta at the witness normalisation b = k = x0 = 1',
    horizon: 't ≥ 5 m/b (outside the boundary layer)',
    horizonHolds: (t, params) => {
      const { m, b } = params;
      if (!Number.isFinite(m) || !Number.isFinite(b) || b === 0) return false;
      return t >= (5 * m) / b;
    },
    parameterRange: 'm k / b² < 1/4, |v0| ≤ 5; with b = k = 1 this is m < 1/4',
    limitCharacter: 'singular',
    uniformity: [
      't ≥ 5 m/b, overdamped, at the witness normalisation b = k = x0 = 1',
      'm k / b² < 1/4, |v0| ≤ 5; the small parameter is ε = m k / b², and the bound is leading order in ε',
    ],
  }),
  regime: DAMPED_REGIME,
  counterexamples: [
    {
      description:
        "inside the boundary layer the reduced model's velocity is wrong by O(1): at " +
        "t = 0.5 m/b with v0 = 5 the velocity error is 3.6, against x'_red = −1",
      witness: 'W8b',
    },
  ],
  witnesses: [
    {
      id: 'W8',
      kind: 'numeric',
      test: TEST_FILE,
      tolerance:
        '|r_slow + k/b| < 2mk²/b³ and |r_fast·m + b| < 2mk/b for m ∈ {1e-1, 1e-2, 1e-3} at b = k = 1 ' +
        'and for m ∈ {1e-2, 1e-3} at b = 0.5, k = 1',
    },
    {
      id: 'W8b',
      kind: 'numeric',
      test: TEST_FILE,
      tolerance:
        "|x_full − x_red| < (m/b)(|v0| + k|x0|/b) for t ≥ 5 m/b; |x'| error > 1 at 0.5 m/b and < 0.05 at 5 m/b",
    },
  ],
  citations: [
    "Kevorkian & Cole, Multiple Scale and Singular Perturbation Methods §2 (Tikhonov's theorem)",
    'Verhulst, Methods and Applications of Singular Perturbations §8 (boundary layers)',
  ],
  reviewStatus: 'proposed',
};

/** The two approximation bridges of this module, in design-note order. @internal */
export const LIMIT_BRIDGES: readonly AtlasBridge[] = [AB_PENDULUM_LINEAR, AB_DAMPED_MASSLESS];

/**
 * The two approximation bridges re-registered through `RelationContract`.
 *
 * The union REQUIRES `bound` on an `approximation`, and `ApproximationBound`
 * requires its own machine `horizonHolds`, so these two lines are what turn
 * Sprint 0's doc-comment requirement into a compile-and-throw one. Both bounds
 * are the records' own, measured ones — nothing is restated here.
 *
 * @internal
 */
const CONTRACT_PENDULUM_LINEAR: RelationContract =
  relationContractOf(AB_PENDULUM_LINEAR);

/** @internal */
const CONTRACT_DAMPED_MASSLESS: RelationContract =
  relationContractOf(AB_DAMPED_MASSLESS);

/** The two limit contracts, in design-note order. @internal */
export const LIMIT_CONTRACTS: readonly RelationContract[] = [
  CONTRACT_PENDULUM_LINEAR,
  CONTRACT_DAMPED_MASSLESS,
];


/** Hypotheses fixed by the shared clock and the two ideal trajectories. @internal */
export const PERIOD_ASSUMPTIONS = ['ideal undamped motion', 'release from rest', 'k/m = g/ℓ'] as const;

/**
 * Compare two ideal models released from rest on the same clock, T0 = 2π√(ℓ/g).
 * Only the period is transported. The requested tolerance tests the two
 * predictions directly. The bridge's uniform domain bound is reported separately.
 * @internal
 */
export function comparePendulumPeriods(
  point: { theta0?: number; periods?: number; tolerance?: number; denied?: boolean },
  bridge: AtlasBridge = AB_PENDULUM_LINEAR,
) {
  const { theta0, periods, tolerance } = point;
  const source: Regime = {
    ...PENDULUM_REGIME,
    inequalities: [{ group: 'theta0', op: '>', bound: 0 }, { group: 'theta0', op: '<', bound: Math.PI }],
  };
  const { bound, regime } = bridge;
  const unresolved = (reason: string) => ({ kind: 'unresolved', reason } as const);
  if (bridge.relation !== 'approximation' || bridge.id !== AB_PENDULUM_LINEAR.id || bridge.premises.length !== 1 ||
      bridge.premises[0] !== 'model-pendulum' || bridge.conclusion !== 'model-spring' ||
      !bridge.transformation || bridge.transformation !== AB_PENDULUM_LINEAR.transformation ||
      regime.family !== FAMILY || !regime.inequalities.some(i => i.group === 'theta0')) {
    return unresolved('Missing compatible pendulum → spring map in the theta0 coordinate.');
  }
  if (!bound?.horizonAt || !bound.horizonHolds || bound.norm !== RELATIVE_PERIOD_NORM || bound.K !== 1 ||
      !Number.isFinite(bound.delta) || bound.delta < 0) {
    return unresolved('Requires an identity map on the relative period norm with a finite budget and horizon.');
  }
  if (point.denied) return unresolved('A required premise of the period comparison was denied.');
  // Release from rest at zero amplitude is stationary and has no measured
  // period. Apply the same strict positivity condition to both predictions.
  const target: Regime = {
    ...regime, inequalities: [...regime.inequalities, { group: 'theta0', op: '>', bound: 0 }],
  };
  const overlap = regimeOverlap(source, target);
  if (overlap === 'disjoint') return { kind: 'disjoint', overlap, reason: 'No shared range of release angles.' } as const;
  if (theta0 === undefined || !Number.isFinite(theta0)) return unresolved('Supply --at theta0 in radians.');
  const checks = [source, target].map(r => regimeHolds(r, { theta0 }).ok);
  if (checks.includes(false) || regimeHolds(PENDULUM_REGIME, { theta0 }).ok !== true) {
    return { kind: 'outside-domain', overlap, reason: 'Require 0 < theta0 ≤ 0.5 radians in both models.' } as const;
  }
  if (checks.includes('unknown')) return unresolved('Missing coordinate for a regime inequality.');
  if (periods === undefined || !Number.isFinite(periods) || periods < 0 ||
      tolerance === undefined || !Number.isFinite(tolerance) || tolerance < 0) {
    return unresolved('Supply nonnegative --periods (t/T0) and --tolerance (relative error).');
  }
  const params = { theta0, T0: 1 };
  const horizon = bound.horizonAt(params);
  if (!horizon || !Number.isFinite(horizon.maximum)) return unresolved('No finite horizon at this amplitude.');
  if (!bound.horizonHolds(periods, params)) {
    return { kind: 'outside-horizon', overlap, reason: 'Require t/T0 < ' + horizon.maximum } as const;
  }
  // The nonlinear period is a complete elliptic integral. The linear spring
  // with k/m = g/ℓ has period T0 at every amplitude. Never use the tolerance
  // or the domain-wide error budget as an input to either prediction.
  const linear = 1;
  const pendulum = 1 + pendulumPeriodErrorAt({ theta0 });
  const difference = Math.abs(pendulum - linear) / linear;
  // Subtraction near unity can lose the entire signal at tiny amplitudes.
  // Avoid classifying tolerances at the precision of the computed periods.
  const resolution = 8 * Number.EPSILON * pendulum;
  if (!Number.isFinite(difference) || difference <= resolution || Math.abs(difference - tolerance) <= resolution) {
    return unresolved('Insufficient numerical resolution for this difference or tolerance.');
  }
  return {
    kind: difference <= tolerance ? 'agree' as const : 'disagree' as const,
    overlap, observable: 'period', unit: 'T0', norm: bound.norm, theta0, periods,
    map: bridge.transformation, assumptions: PERIOD_ASSUMPTIONS,
    horizonExclusive: horizon.maximum, pendulum, linear, difference, tolerance,
    bridgeBudget: bound.delta, withinBridgeBudget: difference <= bound.delta,
  };
}
