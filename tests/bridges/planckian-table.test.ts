import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { loadCatalog } from '../../src/bridges/catalog-load.js';
import { runConfrontation } from '../../src/bridges/confrontations.js';
import type { CatalogFileRecord } from '../../src/bridges/catalog-types.js';

// Legros et al., arXiv:1805.02512, p. 15 Table 1. Independently recompute
// the rounded last column from both sheet slopes, in Ω/K.
const materials = [
  ['Bi2212', 8, 7.4, 0.3], ['Bi2201', 8, 8, 0.4], ['LSCO', 8.2, 8.9, 0.3],
  ['Nd-LSCO', 7.4, 10.6, 0.4], ['PCCO', 1.7, 2.1, 0.2], ['LCCO', 3, 2.6, 0.3],
  ['(TMTSF)2PF6', 2.8, 2.8, 0.3],
] as const;

describe('Planckian reference against transport data', () => {
  it('preserves every inferred coefficient, reported error and individual residual', () => {
    const outcome = runConfrontation(23);
    expect(outcome?.kind).toBe('table');
    if (outcome?.kind !== 'table') throw new Error('Missing material table');
    expect(outcome.comparisonBasis).toBe('encoded-reference');
    expect(outcome.provenance.citation).toContain('1805.02512');
    expect(outcome.provenance.citation).toContain('Table 1');
    expect(outcome.rows).toHaveLength(materials.length);
    const agrees = (rows: typeof outcome.rows) => materials.every(([name, measured, reference, error], i) => {
      const row = rows[i];
      return row?.label.startsWith(name + ' ') && row.sigma === error &&
        row.observed === Math.round(10 * measured / reference) / 10;
    });
    expect(agrees(outcome.rows)).toBe(true);
    expect(agrees(outcome.rows.map(row => ({ ...row, observed: 1, sigma: 0.4 })))).toBe(false);
    for (const row of outcome.rows) {
      expect(row.predicted).toBe(1);
      expect(row.residualInSigma * row.sigma).toBeCloseTo(Math.abs(row.observed - 1), 9);
    }
  });

  it('refuses absent values, nonpositive errors, duplicate labels and stale residuals', () => {
    const raw: CatalogFileRecord = JSON.parse(readFileSync(new URL('../../data/bridge-catalog.json', import.meta.url), 'utf8'));
    const row = { label: 'test', predicted: 1, observed: 2, sigma: 0.5, residualInSigma: 2 };
    const load = (rows: unknown[]) => loadCatalog({ ...raw, confrontations: raw.confrontations.map(c =>
      c.catalogId === 23 ? { ...c, kind: 'table', outcome: { ...c.outcome, kind: 'table', rows } } : c) });
    expect(() => load([row])).not.toThrow();
    for (const invalid of [[], [row, row], [null], [{ ...row, observed: null }],
      [{ ...row, sigma: 0 }], [{ ...row, observed: 1.5 }]]) {
      expect(() => load(invalid)).toThrow();
    }
  });
});
