/**
 * Every declared observable translation (`./translation.ts`), and every
 * bridge's declaration that it carries an observable. A bridge absent here
 * has none, and a tolerance in another observable is not judged for it or
 * through it.
 *
 * @module atlas/translation-registry
 * @internal
 */

export { PERIOD_ASSUMPTIONS, comparePendulumPeriods } from './oscillators/bridges-limits.js';
import { AB_PENDULUM_LINEAR } from './oscillators/bridges-limits.js';
import { BRIDGE_SPRING_LC } from './oscillators/bridges-exact.js';
import { W1TAU_FIXTURE } from './oscillators/norm-transport.js';
import { RELATIVE_PERIOD_NORM } from './oscillators/norms.js';
import { boundPath, horizonOnRoute } from './path-bound.js';
import { regimeHolds } from './regime.js';
import { contextUnion, type Context } from './statement.js';
import { SPRING_LC_PHASE_CARRIAGE } from './oscillators/phase-carriage.js';
import { PENDULUM_PHASE_TRANSLATION } from './oscillators/phase-translation.js';
import { PENDULUM_POSITION_TRANSLATION } from './oscillators/position-translation.js';
import type { ObservableCarriage, ObservableTranslation, TranslationCheck } from './translation.js';
import { runDominanceWitness } from './witness-dominance.js';
import { runNumericWitness } from './witness-numeric.js';
import type { WitnessRunResult } from './witness-result.js';

/**
 * Every declared observable translation, in registry order.
 * `translationsOf` filters the list by bridge.
 *
 * @internal
 */
export const OBSERVABLE_TRANSLATIONS: readonly ObservableTranslation[] = [PENDULUM_PHASE_TRANSLATION, PENDULUM_POSITION_TRANSLATION];

/**
 * Every declaration that a bridge carries an observable unchanged, in registry order.
 * `carriageOf` finds one by bridge and observable.
 *
 * @internal
 */
export const OBSERVABLE_CARRIAGES: readonly ObservableCarriage[] = [SPRING_LC_PHASE_CARRIAGE];

/** The translations declared for one bridge, in registry order. @internal */
export function translationsOf(bridgeId: string): readonly ObservableTranslation[] {
  return OBSERVABLE_TRANSLATIONS.filter((t) => t.bridgeId === bridgeId);
}

/** The bridge's declaration that it carries `observable`, if it makes one. @internal */
export function carriageOf(bridgeId: string, observable: string): ObservableCarriage | undefined {
  return OBSERVABLE_CARRIAGES.find((c) => c.bridgeId === bridgeId && c.observable === observable);
}

/** Run a translation or carriage check of either shape. @internal */
export function runTranslationCheck(check: TranslationCheck): WitnessRunResult {
  return 'kind' in check ? runDominanceWitness(check) : runNumericWitness(check);
}

/** Inputs for a release from rest with ω_s² = g/ℓ = k/m and x0 = ℓ θ0. @internal */
export interface PendulumPeriodRequest {
  readonly contexts: readonly Context[];
  readonly fromModel: string;
  readonly toModel: string;
  readonly transformation: string;
  readonly inverse: string;
  readonly norm: string;
  readonly m: number;
  readonly k: number;
  readonly g: number;
  readonly ell: number;
  readonly L: number;
  readonly C: number;
  readonly theta0: number;
  readonly q0: number;
  readonly circuitTime: number;
}

/** Replay the declared W1τ fixture with explicit ideal-model assumptions. @internal */
export function pendulumPeriodPilot(): PendulumPeriodRequest {
  const exact = BRIDGE_SPRING_LC;
  return {
    // Choose unit mass and length to realize the witness's mechanical frequency.
    m: 1, ell: 1, k: W1TAU_FIXTURE.omegaS ** 2, g: W1TAU_FIXTURE.omegaS ** 2,
    L: W1TAU_FIXTURE.L, C: W1TAU_FIXTURE.C, q0: W1TAU_FIXTURE.q0, theta0: W1TAU_FIXTURE.theta0,
    circuitTime: 0,
    contexts: [{
      assumptions: [],
      excludes: [],
      oscillatorPredicates: ['model-pendulum', 'model-spring', 'model-lc']
        .map(model => ({ model, lossless: true, unforced: true, releasedFromRest: true })),
    }],
    fromModel: 'model-spring',
    toModel: 'model-lc',
    transformation: exact.transformation,
    inverse: exact.inverse ?? '',
    norm: RELATIVE_PERIOD_NORM,
  };
}

/**
 * Check the pendulum → spring → LC period claim against the registered
 * dictionary. The exact map is reversible but only its forward direction has
 * a witnessed norm transport. Caller-supplied contexts never inherit the
 * pilot's predicates. The output concerns relative period error only.
 * @internal
 */
export function composePendulumPeriod(request: PendulumPeriodRequest = pendulumPeriodPilot()) {
  const refuse = (detail: string) => ({ kind: 'no-claim', detail } as const);
  const unknown = (detail: string) => ({ kind: 'unresolved', detail } as const);
  const approx = AB_PENDULUM_LINEAR;
  const exact = BRIDGE_SPRING_LC;
  const path = [approx, exact];
  const { contexts, fromModel, toModel, norm, theta0, m, k, g, ell, L, C, q0, circuitTime } = request;
  if (fromModel !== approx.conclusion || fromModel !== exact.premises[0] || toModel !== exact.conclusion) {
    return refuse('Only the forward spring → LC map carries this period error.');
  }
  if (request.transformation !== exact.transformation || !exact.inverse || request.inverse !== exact.inverse) {
    return refuse(`Require the registered ${exact.id} dictionary and inverse: ${exact.transformation}, ${exact.inverse}`);
  }
  const domain = [
    ...path.flatMap(b => b.sideConditions),
    'release from rest', 'g, ℓ > 0', 'ω_s² = g/ℓ = k/m', 'x0 = ℓ θ0', 'θ0 > 0', 'q0 > 0',
  ];
  const union = contextUnion([...contexts, { assumptions: domain, excludes: [] }]);
  if (union.kind === 'no-union') return refuse(union.detail);
  const facts = union.context.oscillatorPredicates ?? [];
  const missing: string[] = [];
  for (const model of [approx.premises[0], fromModel, toModel]) {
    for (const key of ['lossless', 'unforced', 'releasedFromRest'] as const) {
      const values = facts.filter(f => f.model === model).map(f => f[key]);
      if (values.includes(false)) return refuse(`${model} must be ${key}.`);
      if (!values.includes(true)) missing.push(`${model}.${key}`);
    }
  }
  if (missing.length) return unknown(`Declare ${missing.join(', ')}.`);
  const composed = boundPath(path);
  if (composed.kind === 'no-claim') return refuse(composed.detail);
  const transport = composed.transports?.[0]?.transport;
  if (!transport || norm !== RELATIVE_PERIOD_NORM || norm !== composed.norm) {
    return refuse(`Supported norm: ${RELATIVE_PERIOD_NORM}.`);
  }
  const regime = regimeHolds(approx.regime, { theta0 });
  if (regime.ok === 'unknown') return unknown('Supply a finite amplitude in radians.');
  const parameters = { theta0, m, k, g, ell, L, C, q0 };
  if (![...Object.values(parameters), circuitTime].every(Number.isFinite)) {
    return unknown('Supply finite mechanical and circuit parameters and a circuit time.');
  }
  if (!regime.ok || !Object.values(parameters).every(x => x > 0)) {
    return refuse(`Require positive θ0, m, k, g, ℓ, L, C and q0 within ${approx.bound?.domain}.`);
  }
  // The chart has no budget for a second approximation in the frequency match.
  if (k / m !== g / ell) return refuse('Match the linearized frequency k/m = g/ℓ before mapping to LC.');
  const x0 = ell * theta0;
  const omegaS = Math.sqrt(k / m);
  const scale = omegaS * Math.sqrt(L * C);
  const T0 = 2 * Math.PI * Math.sqrt(L * C);
  if (![x0, omegaS, scale, T0, q0 / x0].every(x => Number.isFinite(x) && x > 0)) {
    return unknown('The amplitude or clock map is outside the finite positive numerical range.');
  }
  const params = { theta0, T0 };
  const mapped = horizonOnRoute(path, composed.transports ?? [], 0);
  const limits = approx.bound?.horizonAt?.(params);
  if (!mapped || !limits || !Number.isFinite(limits.maximum) || !transport.timeMap.uniform) {
    return unknown('A finite horizon on the circuit clock requires uniform time scaling.');
  }
  if (!(circuitTime >= 0 && mapped.holds(circuitTime, params))) {
    return refuse(`Require 0 ≤ t_LC < ${limits.maximum}.`);
  }
  return {
    kind: 'bound' as const,
    route: path.map(b => b.id),
    relation: composed.relation,
    context: union.context,
    domain,
    parameters: { ...parameters, x0, omegaS, circuitTime },
    maps: path.map(({ transformation, inverse, doesNotPreserve }) => ({ transformation, inverse, doesNotPreserve })),
    norm,
    bound: composed.bound,
    uniformity: approx.bound?.uniformity,
    transport: { id: transport.id, K: transport.K, domain: transport.domain, witness: transport.witness.id, basis: transport.basis },
    timeMap: { map: transport.timeMap.map, scale },
    horizon: { ...limits, exclusive: true, T0, condition: mapped.horizon, clock: transport.timeMap.horizon },
    counterexamples: path.flatMap(b => b.counterexamples),
  };
}
