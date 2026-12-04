/**
 * Exact rationals from doubles, for exponents and prefactors.
 *
 * A monomial exponent read from an AST literal (`0.5`, `0.3333333333333333`)
 * and a prefactor recovered by a fit are doubles that stand for small
 * rationals. This module turns one into a core `Fraction` when a rational
 * with a bounded denominator reproduces it to a stated relative tolerance,
 * and refuses otherwise, so an irrational is never approximated into a
 * rational and a rounding error never becomes a denominator of 10¹⁶.
 *
 * A clear miss ends the call at once: a short walk to the two neighbours of `x` among the fractions
 * of the cap proves that none lies within the tolerance (`noFractionWithin`). Otherwise
 * `Fraction.fromNumber(x, cap)` is asked first. Before `@danielsimonjr/mathts-core`
 * 0.18.1 it could return a denominator above its cap; the cap and the tolerance
 * are still checked here, which costs nothing and catches a regression. When that answer is refused, a bounded-denominator scan (the one
 * `dimensional/buckingham.ts` uses for dimension exponents) is the second
 * method, so a rational the continued fraction stepped past is still found.
 *
 * @module composition/rational-exponent
 */

import { Fraction } from '@danielsimonjr/mathts-core';

/** The denominator cap the Buckingham enumerator uses for exponents. @internal */
export const DEFAULT_MAX_DENOMINATOR = 720;

/** Options of {@link rationalize}. @internal */
export interface RationalizeOptions {
  /** Largest denominator accepted (default {@link DEFAULT_MAX_DENOMINATOR}). */
  readonly maxDenominator?: number;
  /** Relative tolerance `|n/d − x| ≤ tolerance·|x|` (default 1e-9); for `x = 0` the match is exact. */
  readonly tolerance?: number;
}

function within(candidate: Fraction, x: number, tolerance: number): boolean {
  const value = fractionToNumber(candidate);
  if (x === 0) return value === 0;
  return Math.abs(value - x) <= tolerance * Math.abs(x);
}

/** The largest cap and the largest x that {@link noFractionWithin} reads, so that its products are exact integers. */
const FAREY_MAX_DENOMINATOR = 1e6;
const FAREY_MAX_X = 1e6;

/**
 * True only when it proves that no fraction with a denominator of at most `maxDenominator`
 * lies within `radius` of `x` (a positive, non-integer double). False means "not proved":
 * the caller then runs the full search.
 *
 * The walk is the Stern–Brocot descent to the two neighbours of `x` in the Farey sequence of
 * that order, in a few steps, with each run of equal moves taken at once. A neighbour pair
 * `p0/q0 < p1/q1` with `p1·q0 − p0·q1 = 1` has no fraction between them with a denominator
 * below `q0 + q1`. So when `q0 + q1` is above the cap, every fraction of the cap lies outside
 * the open interval, and the nearer end is the nearest fraction. The proof reads the
 * neighbours back: it needs the exact integer relation, `q0 + q1` above the cap, and a gap
 * from `x` to each end that is larger than `radius`. A wrong step of the walk can only give
 * a pair that fails that read, never a wrong proof.
 */
function noFractionWithin(x: number, maxDenominator: number, radius: number): boolean {
  if (!(x > 0 && x < FAREY_MAX_X) || !Number.isInteger(maxDenominator)) return false;
  if (!(maxDenominator >= 1 && maxDenominator <= FAREY_MAX_DENOMINATOR)) return false;
  let p0 = Math.floor(x);
  let q0 = 1;
  let p1 = p0 + 1;
  let q1 = 1;
  for (let step = 0; step < 64; step++) {
    if (q0 + q1 > maxDenominator) {
      const upper = p1 * q0;
      const lower = p0 * q1;
      if (!Number.isSafeInteger(upper) || !Number.isSafeInteger(lower) || upper - lower !== 1) return false;
      return x - p0 / q0 > radius && p1 / q1 - x > radius;
    }
    if (x < (p0 + p1) / (q0 + q1)) {
      // The upper end moves down to `hi + j·lo`, for the largest j that keeps x below it and the cap.
      const room = x * q0 - p0;
      if (!(room > 0)) return false;
      const j = Math.min(Math.floor((maxDenominator - q1) / q0), Math.ceil((p1 - x * q1) / room) - 1);
      if (!(j >= 1)) return false;
      p1 += j * p0;
      q1 += j * q0;
    } else {
      // The lower end moves up to `lo + j·hi`, for the largest j that keeps x above it and the cap.
      const room = p1 - x * q1;
      if (!(room > 0)) return false;
      const j = Math.min(Math.floor((maxDenominator - q0) / q1), Math.floor((x * q0 - p0) / room));
      if (!(j >= 1)) return false;
      p0 += j * p1;
      q0 += j * q1;
    }
  }
  return false;
}

/**
 * The rational with denominator ≤ `maxDenominator` that reproduces `x` to
 * the tolerance, or `undefined` when there is none.
 *
 * @internal
 */
export function rationalize(x: number, options: RationalizeOptions = {}): Fraction | undefined {
  if (!Number.isFinite(x)) return undefined;
  const maxDenominator = options.maxDenominator ?? DEFAULT_MAX_DENOMINATOR;
  const tolerance = options.tolerance ?? 1e-9;
  if (Number.isInteger(x)) return new Fraction(x, 1);
  // A clear miss ends here. The radius holds four units of double rounding above the tolerance, so
  // the proof never turns a hit that the search below accepts into a miss.
  const radius = (tolerance + 4 * Number.EPSILON) * Math.abs(x);
  if (noFractionWithin(Math.abs(x), maxDenominator, radius)) return undefined;
  const guess = Fraction.fromNumber(x, BigInt(maxDenominator));
  if (guess.denominator <= BigInt(maxDenominator) && within(guess, x, tolerance)) return guess;
  for (let d = 1; d <= maxDenominator; d++) {
    const n = Math.round(x * d);
    // A safe-integer n/d is the same correctly rounded quotient as the reduced
    // fraction's, so a miss is decided on doubles and no Fraction is built for it
    // (the clean-prefactor rule asks this 43,200 times for one miss).
    if (Number.isSafeInteger(n) && !(Math.abs(n / d - x) <= tolerance * Math.abs(x))) continue;
    const candidate = new Fraction(n, d);
    if (within(candidate, x, tolerance)) return candidate;
  }
  return undefined;
}

/** The double a fraction stands for, MathTS `Fraction#toNumber`. @internal */
export function fractionToNumber(f: Fraction): number {
  return f.toNumber();
}

/** `9/8`, `2`, `-1/3`: the fraction in lowest terms, no sign on the denominator; the parts of a MathTS `Fraction`. @internal */
export function formatRational(f: Fraction): string {
  // `Fraction#toString` prints a decimal (`0.(3)`) since MathTS 0.28; the ratio is built from the parts.
  return f.denominator === 1n ? `${f.numerator}` : `${f.numerator}/${f.denominator}`;
}
