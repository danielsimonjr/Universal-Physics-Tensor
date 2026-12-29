/**
 * Independent numerical checks of the physical dictionaries in the Lean
 * feasibility study. These are development controls. No fixture confers
 * evidence or replaces a proof, a measurement or an executed axiom audit.
 */
import { describe, expect, it } from 'vitest';
import { evaluateBridge } from '../../src/bridges/evaluators.js';
import { evaluateRelation } from '../../src/composition/evaluate-relation.js';
import { quantityRecord } from '../../src/dimensional/quantity-registry.js';
import { C_SI, E_SI, G_SI, HBAR_SI, K_B_SI } from '../../src/core/constants.js';

function integral(f: (x: number) => number, a: number, b: number): number {
  const n = 8192;
  const dx = (b - a) / n;
  let sum = f(a) + f(b);
  for (let i = 1; i < n; i++) sum += (i % 2 === 0 ? 2 : 4) * f(a + i * dx);
  return sum * dx / 3;
}

describe('component proofs and their physical premises (#915)', () => {
  it('recovers one-sided emitted noise from thermal occupations, excluding vacuum noise', () => {
    const R = 1000;
    const T = 300;
    const classical = evaluateBridge(58, { T_K: T, R_ohm: R }).value!;
    // Sum Gibbs weights for a single mode. At x = 0.01 the omitted
    // tail starts above 100 thermal energies.
    const noise = (x: number, vacuum: number) => {
      let weight = 0, moment = 0;
      for (let n = 0; n < 10001; n++) {
        const w = Math.exp(-n * x);
        weight += w;
        moment += (n + vacuum) * w;
      }
      const quantum = K_B_SI * T * x;
      return 4 * R * quantum * moment / weight;
    };
    const x = 0.01;
    const emitted = noise(x, 0);
    expect(emitted / classical).toBeCloseTo(x / Math.expm1(x), 10);
    expect(emitted / classical).toBeGreaterThan(0.99);
    expect(emitted / classical).not.toBeCloseTo(x / (Math.exp(x) + 1), 2);
    expect(noise(1, 0) / classical).toBeLessThan(1);
    expect(noise(1, 0.5) / classical).toBeGreaterThan(1);
  });

  it('uses the full Fermi window and eliminates the compensating electric field', () => {
    const moment = (n: number, slope: number) => integral(x => {
      const tail = Math.exp(-Math.abs(x));
      return (1 + x * slope) * x ** n * tail / (1 + tail) ** 2;
    }, -40, 40);
    const sigma = 1e6;
    const T = 10;
    const kappa = evaluateBridge(61, { sigma_S_per_m: sigma, T_K: T }).value!;
    const predicted = kappa / (sigma * T) * (E_SI / K_B_SI) ** 2;
    expect(moment(2, 0) / moment(0, 0)).toBeCloseTo(predicted, 10);
    // A positive but asymmetric channel on this interval. In scaled
    // units J = m0 E + m1. Setting E = 0 would leave a current.
    const m0 = moment(0, 0.02), m1 = moment(1, 0.02), m2 = moment(2, 0.02);
    const field = -m1 / m0;
    expect(m0 * field + m1).toBeCloseTo(0, 12);
    expect(m1).toBeGreaterThan(0.05);
    expect((m1 * field + m2) / m0).not.toBeCloseTo(predicted, 3);
  });

  it('repeated fresh ancillas dephase a qubit, whereas a negative rate violates positivity', () => {
    // In the X basis, a Z kick swaps the populations. Iterate the
    // two-branch probabilities using an ordinary rotation, not the
    // algebraic expressions in the Lean finite-step calculation.
    const minus = (g: number, t: number, n: number) => {
      const angle = 2 * Math.atan(g * Math.sqrt(t / n) / 2);
      let p = 0;
      for (let i = 0; i < n; i++) p = Math.cos(angle) ** 2 * p + Math.sin(angle) ** 2 * (1 - p);
      return p;
    };
    const population = (rate: number) => (1 - Math.exp(-2 * rate)) / 2;
    const jump = evaluateRelation('be-11-master', { gamma0_per_s: 1, lambda: 0.5, lambda0: 1 });
    if (jump.kind !== 'value') throw new Error('Missing master-equation rate');
    expect(minus(0.5, 1, 8192)).toBeCloseTo(population(jump.value), 4);
    expect(minus(0.5, 1, 8192)).not.toBeCloseTo(population(0.5), 2);
    expect(population(-0.25)).toBeLessThan(0);
  });

  it('distinguishes the trace-corrected spin from the bare current in four dimensions', () => {
    // κ=1, s⁰₀₁=1 and s⁰₁₀=−1. Check the original Cartan field
    // equation in every slot, including those with zero bare source.
    type Tensor = (a: number, i: number, j: number) => number;
    const s: Tensor = (a, i, j) => a !== 0 ? 0 :
      i === 0 && j === 1 ? 1 : i === 1 && j === 0 ? -1 : 0;
    const trace = (q: Tensor, i: number) => [0, 1, 2, 3].reduce((v, a) => v + q(a, i, a), 0);
    const correction = (q: Tensor, a: number, i: number, j: number) =>
      (a === i ? trace(q, j) : 0) - (a === j ? trace(q, i) : 0);
    const satisfies = (q: Tensor) => {
      for (let a = 0; a < 4; a++) for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
        if (q(a, i, j) + correction(q, a, i, j) !== s(a, i, j)) return false;
      }
      return true;
    };
    const solved: Tensor = (a, i, j) => s(a, i, j) + correction(s, a, i, j) / 2;
    expect(solved(0, 0, 1)).toBe(0.5);
    expect(satisfies(solved)).toBe(true);
    expect(satisfies(s)).toBe(false);

    // The signature is (+,−,−,−). Exchanging labels 0 and 1 in
    // the source gives a positive contraction. The original is negative.
    function contraction(q: Tensor) {
      const sign = (a: number) => a === 0 ? 1 : -1;
      let sum = 0;
      for (let a = 0; a < 4; a++) for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
        sum += sign(a) * sign(i) * sign(j) * q(a, i, j) ** 2;
      }
      return sum;
    }
    const swap = (i: number) => i < 2 ? 1 - i : i;
    const positive = contraction((a, i, j) => solved(swap(a), swap(i), swap(j)));
    expect(positive).toBe(1.5);
    expect(contraction(solved)).toBe(-1.5);
    const kappa = 8 * Math.PI * G_SI / C_SI ** 4;
    const catalog = (spin: number) => evaluateRelation('be-17', {
      'einstein-coupling-prefactor-squared': 1 / kappa ** 2,
      'torsion-contraction-scalar': spin * (kappa / C_SI) ** 2,
    });
    expect(quantityRecord('torsion-contraction-scalar')?.dimension).toMatchObject({ L: -4, T: 2 });
    const result = catalog(positive);
    if (result.kind !== 'value') throw new Error('Missing torsion inversion');
    expect(result.value * C_SI ** 2).toBeCloseTo(positive, 12);
    expect(() => catalog(contraction(solved))).toThrow(/outside the validity domain/);
  });
});

describe('independent coefficient checks for feasibility studies (#916)', () => {
  it('extracts the first weak-field term from the eccentric Schwarzschild orbit', () => {
    const e = 0.4;
    const mass = 2e30;
    const radius = G_SI * mass / C_SI ** 2;
    const ratio = (p: number) => {
      const a = p * radius / (1 - e ** 2);
      const leading = evaluateBridge(52, { M_kg: mass, a_m: a, eccentricity: e }).value!;
      const advance = integral(chi => 1 / Math.sqrt(1 - (6 + 2 * e * Math.cos(chi)) / p) - 1,
        0, 2 * Math.PI);
      return advance / leading;
    };
    expect(ratio(1e6)).toBeCloseTo(1, 5);
    expect(ratio(30)).toBeGreaterThan(1.1);
    expect(() => ratio(10)).toThrow(/outside the validity domain/);
  });

  it('integrates the two-polarization pressure, rejecting a scalar half-count', () => {
    const d = 1e-6;
    const x = integral(t => t === 0 ? 0 : t ** 3 / Math.expm1(t), 0, 60);
    const pressure = -HBAR_SI * C_SI * x / (Math.PI ** 2 * (2 * d) ** 4);
    const encoded = evaluateBridge(56, { d_m: d }).value!;
    expect(pressure / encoded).toBeCloseTo(1, 9);
    expect(pressure / (2 * encoded)).not.toBeCloseTo(1, 2);
  });

  it('tests detector detailed balance using the accelerated two-point function', () => {
    // Integrate on z = a Δτ/c − i, inside the analytic strip.
    // Take the real part of −exp(−iqz)/sinh²(z/2). Normalization
    // cancels between upward and downward transitions.
    const response = (q: number) => integral(t => {
      const x = Math.sinh(t / 2) * Math.cos(0.5);
      const y = -Math.cosh(t / 2) * Math.sin(0.5);
      return -Math.exp(-q) * ((x * x - y * y) * Math.cos(q * t) - 2 * x * y * Math.sin(q * t)) /
        (x * x + y * y) ** 2;
    }, -40, 40);
    const a = 1e20;
    const q = 0.35;
    const energy = q * HBAR_SI * a / C_SI;
    const temperature = evaluateBridge(57, { a_m_s2: a }).value!;
    const observed = response(q) / response(-q);
    expect(observed).toBeCloseTo(Math.exp(-energy / (K_B_SI * temperature)), 10);
    expect(observed).not.toBeCloseTo(Math.exp(-energy / (2 * K_B_SI * temperature)), 3);
  });

  it('eliminates the common BCS pairing strength with a finite pairing cutoff', () => {
    // X = cutoff/(2 k_B T_c). Change variable t = log(1+x) to
    // integrate the linearized kernel over many decades.
    const gapRatio = (X: number) => {
      const inverseCoupling = integral(t => {
        const x = Math.expm1(t);
        return x === 0 ? 1 : (1 + x) * Math.tanh(x) / x;
      }, 0, Math.log1p(X));
      return 4 * X / Math.sinh(inverseCoupling);
    };
    const Tc = 4;
    const encoded = 2 * evaluateBridge(62, { T_c_K: Tc }).value! / (K_B_SI * Tc);
    expect(gapRatio(1e4)).toBeCloseTo(encoded, 7);
    expect(gapRatio(1)).not.toBeCloseTo(encoded, 2);
  });
});
