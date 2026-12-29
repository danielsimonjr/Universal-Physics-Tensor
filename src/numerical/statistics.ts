/**
 * Scalar statistics read from MathTS, typed back as the numbers they are.
 *
 * The typed MathTS functions (`mean`, `std`, `lgamma`, `betaln`) are dispatch objects
 * whose declared return is `unknown`; each reader here takes its number
 * through `core/mathts-read`, so a caller never carries an `unknown` into
 * arithmetic.
 *
 * @module numerical/statistics
 */
import { betaln, lgamma, mean, std } from '@danielsimonjr/mathts-functions';
import { numberFrom } from '../core/mathts-read.js';

/** MathTS `mean` of a non-empty number array. @throws RangeError on an empty array. @internal */
export function meanOf(values: readonly number[]): number {
  if (values.length === 0) throw new RangeError('meanOf: no values');
  // The `mean` overloads of @danielsimonjr/mathts-functions 0.86 take `number[]`; `mean` reads and does not write its argument.
  return numberFrom('mean', mean(values as number[]));
}

/**
 * MathTS `std` with the `uncorrected` (population, divide by n) normalization.
 * @throws RangeError on an empty array.
 */
function populationStd(values: readonly number[]): number {
  if (values.length === 0) throw new RangeError('populationStd: no values');
  return numberFrom('std', std([...values], 'uncorrected'));
}

/** Natural log of the gamma function for real arguments. */
function logGamma(z: number): number {
  return numberFrom('lgamma', lgamma(z));
}

/**
 * The lattice random walk uses C(n, k) = 1 / (k B(k, n-k+1)).
 * MathTS betaln avoids subtracting three independently rounded log-factorials
 * at the centre of a large distribution. Use symmetry to evaluate the shorter tail.
 * @internal
 */
export function logChoose(n: number, k: number): number {
  // Preserve the original operation order for small walks, including the
  // archived diffusion witness. At this scale log-factorials are below 2^13.
  if (n <= 1024) return logGamma(n + 1) - logGamma(k + 1) - logGamma(n - k + 1);
  const m = Math.min(k, n - k);
  // For small integer arguments betaln itself can lose precision through
  // cancellation. At most nine log ratios suffice here, independent of n.
  if (Number.isInteger(m) && m >= 0 && m < 10) {
    let total = 0;
    for (let i = 1; i <= m; i++) total += Math.log((n - m + i) / i);
    return total;
  }
  return -numberFrom('betaln', betaln(m, n - m + 1)) - Math.log(m);
}

/** The mean of a set of ratios and their coefficient of variation (population σ over |mean|). @internal */
export interface RatioSpread {
  readonly mean: number;
  /** `σ/|mean|`; `Infinity` when the mean is 0 and the ratios are not all 0, `NaN` when they are all 0 or any ratio is not finite. */
  readonly cv: number;
}

/**
 * How far a set of ratios is from one constant: the mean and `σ/|mean|`. A
 * monomial fit is accepted when the ratios of a formula to the candidate
 * monomial agree to a relative spread below the caller's threshold.
 * @internal
 */
export function ratioSpread(ratios: readonly number[]): RatioSpread {
  const m = meanOf(ratios);
  return { mean: m, cv: populationStd(ratios) / Math.abs(m) };
}
