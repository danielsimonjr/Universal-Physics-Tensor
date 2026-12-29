import { describe, expect, it } from 'vitest';
import { formatQuantityLatex, renderNotation } from '../../src/visualization/notation.js';

describe('quantity notation', () => {
  const engineering = { notation: 'engineering' } as const;

  it('shifts the decimal point in both directions and keeps the sign', () => {
    expect(formatQuantityLatex(-0.0000125)).toBe('-1.25 \\times 10^{-5}');
    expect(formatQuantityLatex(-0.0000125, engineering)).toBe('-12.5 \\times 10^{-6}');
    expect(formatQuantityLatex(42000, engineering)).toBe('42 \\times 10^{3}');
    expect(formatQuantityLatex(100, engineering)).toBe('100 \\times 10^{0}');
    expect(formatQuantityLatex(-0, engineering)).toBe('0');
  });

  it('rounds before choosing the exponent and preserves requested decimal zeros', () => {
    expect(formatQuantityLatex(999.99, { ...engineering, significantDigits: 3 }))
      .toBe('1.00 \\times 10^{3}');
    expect(formatQuantityLatex(0.00099999, { ...engineering, significantDigits: 2 }))
      .toBe('1.0 \\times 10^{-3}');
  });

  it('round-trips extreme doubles without computing powers that underflow', () => {
    for (const value of [Number.MIN_VALUE, -Number.MAX_VALUE, Math.PI, 1e-307, 1e308]) {
      const latex = formatQuantityLatex(value, engineering);
      const match = /^(-?[\d.]+) \\times 10\^{(-?\d+)}$/.exec(latex)!;
      expect(Number(match[2]) / 3).toBe(Math.floor(Number(match[2]) / 3));
      expect(Number(match[1] + 'e' + match[2])).toBe(value);
    }
  });

  it('rejects invalid ranges instead of manufacturing a label', () => {
    for (const value of [Infinity, -Infinity, NaN]) expect(() => formatQuantityLatex(value)).toThrow(RangeError);
    for (const significantDigits of [0, 1.5, 18, NaN]) {
      expect(() => formatQuantityLatex(1, { significantDigits })).toThrow(RangeError);
    }
  });
});

describe('SciEngJS output', () => {
  it('renders the engineering mantissa and exponent into presentation MathML', async () => {
    const math = await renderNotation(0.0000125, { notation: 'engineering', format: 'mathml' });
    expect(math).toContain('<msup');
    expect(math).toContain('>12.5</mn>');
    expect(math).toContain('>6</mn>');
  });

  it('draws a tensor equation as paths and propagates invalid TeX', async () => {
    const svg = await renderNotation({ equation: 'E=mc^2' });
    expect(svg).toContain('<svg');
    expect(svg).toContain('<path');
    await expect(renderNotation({ equation: '\\unknowncommand' })).rejects.toMatchObject({ code: 'E_INPUT' });
  });
});
