import { describe, expect, it } from 'vitest';
import { adjudicationFor } from '../../src/composition/adjudication.js';
import { evaluateRelation } from '../../src/composition/evaluate-relation.js';
import { H_SI, K_B_SI } from '../../src/core/constants.js';

function energy(id: string, inputs: Record<string, number>): number {
  const result = evaluateRelation(id, inputs);
  if (result.kind !== 'value') throw new Error('Missing energy for ' + id);
  return result.value;
}

// Work on one particle in a two-box reset. Midpoint quadrature of P dV
// uses no logarithm. Compare ratios so that zero cannot pass a joule test.
function compression(T: number, finalVolume: number, ratio: number): number {
  const slices = 8192;
  const dv = finalVolume * (ratio - 1) / slices;
  let work = 0;
  for (let i = 0; i < slices; i++) {
    const volume = finalVolume + (i + 0.5) * dv;
    work += K_B_SI * T / volume * dv;
  }
  return work;
}

// Frequency is ordinary frequency in Hz. The event counts are integer
// photon numbers in a single mode. Each listed event has the same weight.
function radiation(nu: number, counts: number[]) {
  const quantum = energy('CE-planck-einstein', { nu });
  const joules = counts.map(n => n * quantum);
  const mean = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;
  const meanCount = mean(counts);
  const countError = mean(counts.map(n => (n - 1) ** 2));
  return { joules, meanHeat: mean(joules), meanCount, countError, exactlyOne: countError === 0 };
}

describe('PE-1 photon-count controls (#932)', () => {
  it.each([4, 300, 1000])('recovers the contact-only mean heat at %i K', T => {
    const Q = energy('be-16', { temperature_K: T });
    const work = compression(T, 3e-12, 2);
    expect(Q).toBeGreaterThan(0);
    expect(work / Q).toBeCloseTo(1, 8);
    expect(compression(T, 5e-9, 4) / Q).toBeCloseTo(2, 7);
    const nu = Q / H_SI;
    expect((work + radiation(nu, [0]).meanHeat) / Q).toBeCloseTo(1, 8);
    expect((work + radiation(nu, [1]).meanHeat) / Q).toBeCloseTo(2, 8);
  });

  it('matches a fixed deposited energy with different photon numbers', () => {
    const Q = energy('CE-landauer', { temperature: 300 });
    const nu = Q / H_SI;
    expect(nu / 1e12).toBeCloseTo(4.332853139, 8);
    const one = radiation(nu, [1]);
    const pair = radiation(nu / 2, [2]);
    expect(one.joules[0] / Q).toBeCloseTo(1, 12);
    expect(pair.joules[0] / Q).toBeCloseTo(1, 12);
    expect(one.exactlyOne).toBe(true);
    expect(pair.exactlyOne).toBe(false);
    expect(radiation(nu, [2]).joules[0] / Q).toBeCloseTo(2, 12);
  });

  it('distinguishes count distributions with identical mean count and heat', () => {
    const Q = energy('CE-landauer', { temperature: 300 });
    const nu = Q / H_SI;
    const single = radiation(nu, [1, 1]);
    const mixture = radiation(nu, [0, 2]);
    expect(mixture.meanHeat / single.meanHeat).toBeCloseTo(1, 12);
    expect(mixture.meanCount).toBe(single.meanCount);
    expect(mixture.joules[0]).toBe(0);
    expect(mixture.joules[1] / Q).toBeCloseTo(2, 12);
    expect(single.countError).toBe(0);
    expect(mixture.countError).toBe(1);
    expect(single.exactlyOne).toBe(true);
    expect(mixture.exactlyOne).toBe(false);
    expect(adjudicationFor('erasure-energy', 'photon-energy')?.verdict).toBe('decoy');
  });
});
