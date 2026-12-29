// Numerical checks of the source figures in docs/research/phase3-dataset-verification.md.
// Report descriptive differences only. These samples do not populate the catalog.
import { evaluateRelation } from '../dist/composition/evaluate-relation.js';

function value(id, inputs) {
  const result = evaluateRelation(id, inputs);
  if (result.kind !== 'value' || !(result.value > 0 && Number.isFinite(result.value))) {
    throw new Error(`No finite positive prediction for ${id}`);
  }
  return result.value;
}

// Bérut et al. arXiv:1503.06537 pp. 12–14, Eq. 15 and Fig. 8.
// Any positive nominal temperature cancels. 300 K is a normalization check.
const fullReset = value('be-16', { temperature: 300 }) / (1.380649e-23 * 300);
const success = 0.8;
const partialReset = fullReset + success * Math.log(success) + (1 - success) * Math.log1p(-success);
const freeIntercept = 0.72;
const allTrajectories = 0.26;
const partialGap = heat => heat - partialReset;
const relativeGap = heat => heat / fullReset - 1;
const erasure = {
  units: 'k_B T', forceSeconds: 40, success, successOnly: 0.59, allTrajectories, allMinusPartialBound: partialGap(allTrajectories),
  fullReset, partialReset, freeIntercept, relativeGap: relativeGap(freeIntercept),
};

// Data behind Lelli et al. Fig. 2, first columns in log10(m/s²), spread in dex.
// Include the first bin outside the cut as a boundary control.
const scale = 1.2e-10;
const data = [
  [-11.69, -10.75, 0.18, 75],
  [-11.48, -10.70, 0.16, 191],
  [-11.26, -10.57, 0.15, 308],
  [-11.05, -10.43, 0.14, 323],
];
const bins = data.filter(([x]) => 10 ** x / scale <= 0.05).map(([logBar, logObserved, spread, n]) => {
  const g = 10 ** logBar;
  const deep = Math.log10(Math.sqrt(g * scale));
  const mass = 1;
  const full = Math.log10(value('be-38', {
    'newtonian-force': mass * g, mass, 'mond-acceleration-scale': scale,
  }) / mass);
  const fit = Math.log10(g / -Math.expm1(-Math.sqrt(g / scale)));
  return { logBar, logObserved, spread, n, deep, full, fit, residualDex: logObserved - deep };
});

// Compare provenance, not closeness. A freely fitted intercept is still
// conditional on successful erasure. A binned SPARC subset reuses the fit.
function eligibleReset({ heat, origin, unconditional, perfect, error }) {
  return Number.isFinite(heat) && origin === 'experiment' && unconditional && perfect && Number.isFinite(error) && error > 0;
}
function overlaps(calibration, evaluation) {
  return evaluation.some(source => calibration.includes(source));
}
const calibration = ['SPARC-153'];
const acceleration = { overlap: overlaps(calibration, ['SPARC-153']), bins };
const optimized = { unconditional: false, perfect: false, error: null };
erasure.constrainedFitEligible = eligibleReset({ ...optimized, heat: fullReset, origin: 'imposed' });
erasure.freeFitEligible = eligibleReset({ ...optimized, heat: freeIntercept, origin: 'experiment' });

// Synthetic controls vary one assumption at a time and supply no scientific evidence.
const complete = { heat: 0.73, origin: 'experiment', unconditional: true, perfect: true, error: 0.1 };
const controls = {
  eligible: eligibleReset(complete),
  imposed: eligibleReset({ ...complete, origin: 'imposed' }),
  reusedBoundGap: relativeGap(fullReset),
  reusedBoundEligible: eligibleReset({ ...complete, heat: fullReset, origin: 'theory' }),
  perturbedMinusPartialBound: partialGap(allTrajectories - 0.1),
  conditional: eligibleReset({ ...complete, unconditional: false }),
  missingError: eligibleReset({ ...complete, error: null }),
  disjoint: !overlaps(calibration, ['external']),
  partialOverlap: overlaps(calibration, ['external', 'SPARC-153']),
};
console.log(JSON.stringify({ erasure, acceleration, controls }, null, 2));
