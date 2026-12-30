/** Independent finite-model controls for the derivations in bath-and-torsion.md. */
import { describe, it, expect } from 'vitest';
import { evaluateRelation } from '../../src/composition/evaluate-relation.js';

type Matrix = number[][];
const matrix = (n: number, entry: (i: number, j: number) => number): Matrix =>
  Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => entry(i, j)));
const transpose = (a: Matrix) => matrix(a.length, (i, j) => a[j]![i]!);
const mul = (a: Matrix, b: Matrix) =>
  matrix(a.length, (i, j) => a[i]!.reduce((s, x, k) => s + x * b[k]![j]!, 0));
const project = (u: Matrix, rho: Matrix) => mul(mul(u, rho), transpose(u));

/** An explicit real 8×8 joint rotation on ancilla × qubit × spectator. */
function collision(angle: number) {
  const c = Math.cos(angle), s = Math.sin(angle);
  return matrix(8, (i, j) => {
    if (i === j) return c;
    if (Math.abs(i - j) !== 4) return 0;
    const kick = i % 4 < 2 ? 1 : -1;
    return (i < j ? -s : s) * kick;
  });
}

const attach = (rho: Matrix) => matrix(8, (i, j) => i < 4 && j < 4 ? rho[i]![j]! : 0);
const discard = (rho: Matrix) => matrix(4, (i, j) => rho[i]![j]! + rho[i + 4]![j + 4]!);
const bell = matrix(4, (i, j) => i % 3 === 0 && j % 3 === 0 ? 0.5 : 0);

describe('fresh two-level bath (#928)', () => {
  it('traces both outcomes on a Bell state with an untouched spectator', () => {
    const angle = 0.3;
    const u = collision(angle);
    const check = mul(transpose(u), u);
    for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) {
      expect(check[i]![j]).toBeCloseTo(i === j ? 1 : 0, 13);
    }
    const rho = discard(project(u, attach(bell)));
    const coherence = Math.cos(2 * angle);
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
      expect(rho[i]![j]).toBeCloseTo(bell[i]![j]! * (i === j ? 1 : coherence), 13);
    }
    const a = rho[0]![0]!, b = rho[0]![3]!, d = rho[3]![3]!;
    expect(a + d).toBeCloseTo(1, 13);
    expect(a * d - b * b).toBeGreaterThan(0);
    // A correlated second collision propagates the *joint* state.
    const reused = discard(project(u, project(u, attach(bell))));
    const fresh = discard(project(u, attach(rho)));
    expect(reused[0]![3]).toBeCloseTo(0.5 * Math.cos(4 * angle), 13);
    expect(fresh[0]![3]).toBeCloseTo(0.5 * coherence ** 2, 13);
    expect(reused[0]![3]).not.toBeCloseTo(fresh[0]![3]!, 3);
  });

  it('bounds the iterated coherence error and distinguishes the physical clock', () => {
    const g = 0.7, T = 1.2;
    const jump = evaluateRelation('be-11-master', { gamma0_per_s: 1, lambda: g, lambda0: 1 });
    if (jump.kind !== 'value') throw new Error('Missing reference rate');
    const gamma = jump.value;
    const target = Math.exp(-2 * gamma * T);
    let previous = 1;
    for (const n of [16, 64, 256, 1024]) {
      const dt = T / n;
      const angle = 2 * Math.atan(g * Math.sqrt(dt) / 2);
      const u = collision(angle);
      let rho = bell;
      for (let k = 1; k <= n; k++) {
        rho = discard(project(u, attach(rho)));
        const error = Math.abs(2 * rho[0]![3]! - Math.exp(-2 * gamma * k * dt));
        if (error > 6 * gamma ** 2 * T * dt) throw new Error('Uniform error bound violated');
      }
      const error = Math.abs(2 * rho[0]![3]! - target);
      expect(error).toBeLessThan(previous);
      previous = error;
    }
    expect(previous).toBeLessThan(0.001);
    expect(Math.exp(-gamma * T)).not.toBeCloseTo(target, 2);
    // A bounded interaction acts for dt. The dephasing disappears in the limit.
    const fixed = (n: number) => Math.cos(4 * Math.atan(g * T / (2 * n))) ** n;
    expect(fixed(1024)).toBeGreaterThan(fixed(16));
    expect(fixed(1024)).toBeGreaterThan(0.998);
    expect(fixed(1024)).not.toBeCloseTo(target, 2);
  });
});

type Tensor = (a: number, i: number, b: number) => number;
const indices = [0, 1, 2, 3];
const sign = (i: number) => i === 0 ? 1 : -1;
const trace = (q: Tensor, i: number) => indices.reduce((r, a) => r + q(a, i, a), 0);
const lift = (q: Tensor, a: number, i: number, j: number) =>
  (a === i ? trace(q, j) : 0) - (a === j ? trace(q, i) : 0);

/** Compute the raw curvature at a normal-frame point with constant local K
 * using commutators of connection matrices. No contracted trace formula. */
function scalar(k: Tensor) {
  const connection = indices.map(d => matrix(4, (a, b) => sign(a) * k(a, d, b)));
  let result = 0;
  for (const a of indices) for (const b of indices) {
    const ab = mul(connection[a]!, connection[b]!);
    const ba = mul(connection[b]!, connection[a]!);
    result += sign(b) * (ab[a]![b]! - ba[a]![b]!);
  }
  return result;
}

it('varies the skew connection and reconstructs torsion from the source (#929)', () => {
  const k: Tensor = (a, d, b) => (a - b) * (1 + d + a * b);
  const q: Tensor = (a, i, j) => sign(a) * (k(a, i, j) - k(a, j, i));
  const coupling = 2;
  const spin = new Map<string, number>();
  for (const d of indices) for (const p of indices) for (const r of indices) {
    const varied = (t: number) => scalar((a, i, b) => {
      const shift = Number(a === p && b === r) - Number(a === r && b === p);
      return k(a, i, b) + (i === d ? t * shift : 0);
    });
    // The centered derivative is exact for a quadratic action.
    const derivative = (varied(1) - varied(-1)) / 2;
    const s = derivative / (2 * coupling * sign(p) * sign(r));
    spin.set([d, p, r].join(','), s);
    expect(coupling * s).toBe(q(d, p, r) + lift(q, d, p, r));
  }
  const s: Tensor = (a, i, j) => spin.get([a, i, j].join(','))!;
  expect(indices.some(i => trace(s, i) !== 0)).toBe(true);
  let bareFailures = 0;
  for (const a of indices) for (const i of indices) for (const j of indices) {
    if (coupling * s(a, i, j) !== q(a, i, j)) bareFailures++;
    expect(coupling * (s(a, i, j) + lift(s, a, i, j) / 2) === q(a, i, j)).toBe(true);
  }
  expect(bareFailures).toBeGreaterThan(0);
});
