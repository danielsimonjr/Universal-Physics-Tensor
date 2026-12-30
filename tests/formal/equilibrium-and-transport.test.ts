import { describe, expect, it } from 'vitest';
import { evaluateBridge } from '../../src/bridges/evaluators.js';
import { E_SI, K_B_SI } from '../../src/core/constants.js';

function midpoint(f: (x: number) => number, a: number, b: number, n: number) {
  const dx = (b - a) / n;
  let sum = 0;
  for (let i = 0; i < n; i++) sum += f(a + (i + 0.5) * dx);
  return dx * sum;
}

// Exact three-level system in units ℏ = 1. Two transitions share the
// fundamental frequency, and a third transition has twice that frequency.
const levels = [0, 2, 4];
const flux = [[0, 1, 0.25], [1, 0, -1.5], [0.25, -1.5, 0]];
const thermalEnergy = 1.8;
const gibbs = levels.map(E => Math.exp(-E / thermalEnergy));
const Z = gibbs.reduce((a, b) => a + b, 0);

// Ordered trace of Φ(t)Φ(0), using the Heisenberg phases directly.
// Sample a complete period for each discrete Fourier coefficient.
function coefficient(nu: number) {
  return midpoint(t => {
    let sum = 0;
    for (const [i, Ei] of levels.entries()) {
      for (const [j, Ej] of levels.entries()) {
        sum += gibbs[i]! * flux[i]![j]! * flux[j]![i]! * Math.cos((nu + Ei - Ej) * t);
      }
    }
    return sum / Z;
  }, 0, Math.PI, 64) / Math.PI;
}

describe('ordered voltage noise and causal dissipation (#930)', () => {
  it('resolves a shared gap and separates the two orders from the symmetrized line', () => {
    expect(coefficient(2)).toBeCloseTo((1 + 2.25 * gibbs[1]!) / Z, 12);
    for (const w of [2, 4]) {
      const positive = w ** 2 * coefficient(w);
      const negative = w ** 2 * coefficient(-w);
      expect(negative).toBeGreaterThan(0);
      expect(positive / negative).toBeCloseTo(Math.exp(w / thermalEnergy), 11);
      const impedance = (positive - negative) / (2 * w);
      const emitted = 4 * impedance * w / Math.expm1(w / thermalEnergy);
      expect(2 * negative).toBeCloseTo(emitted, 12);
      expect(positive + negative).toBeGreaterThan(emitted);
      expect(2 * positive).not.toBeCloseTo(emitted, 4);
      expect((negative - positive) / (2 * w)).toBeLessThan(0);
    }
  });

  it('transforms the retarded commutator and checks the mass in dν/(2π)', () => {
    const w = 2;
    const X = coefficient(w);
    const Y = coefficient(-w);
    const eta = 0.4;
    const probe = 1.6;
    const imaginary = (t: number) => X * Math.sin(-w * t) + Y * Math.sin(w * t);
    const response = midpoint(t =>
      Math.exp(-eta * t) * Math.sin(probe * t) * (imaginary(-t) - imaginary(t)), 0, 80, 32768);
    const peak = (v: number, width: number) => width / (width ** 2 + v ** 2);
    expect(response).toBeCloseTo((X - Y) * (peak(probe - w, eta) - peak(probe + w, eta)), 9);
    expect(response).toBeGreaterThan(0);
    // Integrate the two regulated poles over positive angular frequencies.
    // The high-frequency tails cancel after taking the difference.
    const width = 0.02;
    const angular = midpoint(v => v * (X - Y) * (peak(v - w, width) - peak(v + w, width)),
      0, 80, 65536);
    const predicted = w * (X - Y) / 2;
    expect(angular / (2 * Math.PI) / predicted).toBeCloseTo(1, 3);
    expect(angular / predicted).not.toBeCloseTo(1, 1);
  });
});

// Use physical energy relative to μ in units k_B = |e| = 1 and signed
// electron charge −1. The perturbation solves the steady shell equation.
// The field is obtained from two current measurements, independently of
// the moment formula. The energy window is divided into equal-width cells.
function channel(T: number, lifetime: (energy: number) => number) {
  function current(field: number, gradient: number, heat: boolean) {
    return midpoint(energy => {
      const x = energy / T;
      const derivative = -1 / (4 * T * Math.cosh(x / 2) ** 2);
      const velocity = Math.sqrt(2);
      const deltaF = -lifetime(energy) * velocity * derivative * (-field - x * gradient);
      return (heat ? energy : -1) * velocity * deltaF;
    }, -40 * T, 40 * T, 65536);
  }
  const sigma = current(1, 0, false);
  const E = -current(0, 1, false) / sigma;
  return {
    sigma, E, residual: current(E, 1, false),
    lorenz: -current(E, 1, true) / (sigma * T),
    shorted: -current(0, 1, true) / (sigma * T),
  };
}

describe('degenerate elastic transport (#931)', () => {
  const catalog = evaluateBridge(61, { sigma_S_per_m: 1, T_K: 1 }).value! * (E_SI / K_B_SI) ** 2;

  it('approaches the catalog value for a regular asymmetric lifetime', () => {
    const tau = (E: number) => Math.abs(E) < 4 ? 1 + 0.8 * Math.tanh(E) : 0;
    const warm = channel(0.1, tau);
    const cold = channel(0.0001, tau);
    expect(warm.sigma).toBeCloseTo(2, 10);
    expect(warm.E).toBeLessThan(-0.2);
    expect(warm.residual).toBeCloseTo(0, 11);
    expect(warm.shorted - warm.lorenz).toBeCloseTo(warm.E ** 2, 10);
    expect(warm.lorenz).not.toBeCloseTo(catalog, 2);
    expect(cold.lorenz).toBeCloseTo(catalog, 6);
    expect(Math.abs(cold.E)).toBeLessThan(0.001);
  });

  it('fails at a sharp band edge even when the uncorrected ratio agrees', () => {
    const step = (E: number) => E > 0 ? 1 : 0;
    for (const T of [0.1, 0.0001]) {
      const edge = channel(T, step);
      expect(edge.residual).toBeCloseTo(0, 11);
      expect(edge.shorted).toBeCloseTo(catalog, 10);
      expect(edge.lorenz).toBeCloseTo(catalog - (2 * Math.LN2) ** 2, 6);
      expect(edge.lorenz).toBeLessThan(catalog / 2);
    }
  });
});
