import '../helpers/dist.js';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { expect, it } from 'vitest';

it('replays the heat and acceleration observations without qualifying in-sample fits', () => {
  const run = spawnSync(process.execPath, [fileURLToPath(new URL('../../tools/dataset-replay.mjs', import.meta.url))],
    { encoding: 'utf8' });
  expect(run.status, run.stderr).toBe(0);
  const { erasure, acceleration, controls } = JSON.parse(run.stdout);
  expect(controls).toMatchObject({
    eligible: true, imposed: false, conditional: false, missingError: false,
    disjoint: true, partialOverlap: true,
  });
  expect(erasure.allMinusPartialBound).toBeGreaterThan(0);
  expect(controls.perturbedMinusPartialBound).toBeLessThan(0);
  expect(controls.reusedBoundGap).toBe(0);
  expect(controls.reusedBoundEligible).toBe(false);
  expect(erasure.fullReset).toBeCloseTo(Math.log(2), 13);
  expect(erasure.partialReset).toBeCloseTo(0.192744757, 8);
  expect(erasure.allTrajectories).toBeGreaterThan(erasure.partialReset);
  expect(erasure.allTrajectories).toBeLessThan(erasure.fullReset);
  expect(erasure.successOnly).toBeCloseTo(0.59);
  expect(erasure.relativeGap).toBeCloseTo(0.72 / Math.log(2) - 1, 10);
  expect(erasure.constrainedFitEligible).toBe(false);
  expect(erasure.freeFitEligible).toBe(false);
  expect(acceleration.overlap).toBe(true);
  expect(acceleration.bins.map((b: { n: number }) => b.n)).toEqual([75, 191, 308]);
  for (const b of acceleration.bins) {
    expect(b.deep).toBeCloseTo((b.logBar + Math.log10(1.2e-10)) / 2, 12);
    expect(b.full).toBeGreaterThan(b.deep);
    expect(b.fit).toBeGreaterThan(b.full);
    expect(b.residualDex).toBeCloseTo(b.logObserved - b.deep, 10);
  }
});
