/**
 * Display quantities and tensor equations without changing the values used by solvers.
 * @module visualization/notation
 * @public
 */

import type { CellBase } from '../core/cell.js';

/** Decimal precision and exponent convention for a numeric label. @public */
export interface QuantityNotation {
  /** Scientific by default. Engineering uses powers of one thousand. */
  readonly notation?: 'scientific' | 'engineering';
  /** From 1 to 17. Omit for the shortest decimal that reproduces the input double. */
  readonly significantDigits?: number;
}

/**
 * Write a finite quantity as LaTeX without math delimiters. Both signed zeros print as 0.
 * Rounding takes place before exponent selection so a carry can move to the next power.
 * @public
 */
export function formatQuantityLatex(value: number, options: QuantityNotation = {}): string {
  const { notation = 'scientific', significantDigits } = options;
  if (!Number.isFinite(value)) throw new RangeError('Expected a finite quantity');
  if (notation !== 'scientific' && notation !== 'engineering') throw new RangeError('Unknown notation');
  if (significantDigits !== undefined &&
      (!Number.isInteger(significantDigits) || significantDigits < 1 || significantDigits > 17)) {
    throw new RangeError('Expected 1 to 17 significant digits');
  }
  if (value === 0) return '0';

  // Shift the decimal as text. The engineering power 10^-324 underflows in binary64.
  const [mantissa, power] = Math.abs(value)
    .toExponential(significantDigits === undefined ? undefined : significantDigits - 1).split('e');
  const exponent = Number(power);
  const displayed = notation === 'engineering' ? 3 * Math.floor(exponent / 3) : exponent;
  const point = 1 + exponent - displayed;
  const digits = mantissa.replace('.', '').padEnd(point, '0');
  const decimal = digits.length > point ? digits.slice(0, point) + '.' + digits.slice(point) : digits;
  return `${value < 0 ? '-' : ''}${decimal} \\times 10^{${displayed}}`;
}

/**
 * Render a quantity or a tensor cell's LaTeX equation to standalone SVG (default)
 * or presentation MathML. Numeric options apply only to quantities. SciEngJS runs
 * in a Node worker and rejects invalid TeX. The returned string contains markup.
 * @public
 */
export async function renderNotation(
  input: number | Pick<CellBase, 'equation'>,
  options: QuantityNotation & { readonly format?: 'svg' | 'mathml' } = {},
): Promise<string> {
  const { format = 'svg' } = options;
  if (format !== 'svg' && format !== 'mathml') throw new RangeError('Unknown notation format');
  const source = typeof input === 'number' ? formatQuantityLatex(input, options) : input.equation;
  const { render } = await import('@danielsimonjr/sciengjs');
  const result = await render({ type: 'math', source, format });
  return new TextDecoder().decode(result.bytes);
}
