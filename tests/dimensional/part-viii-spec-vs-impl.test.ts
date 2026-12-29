/**
 * Spec ↔ implementation drift guard for Part-VIII Metric Layer.
 *
 * Per v0.3.0-Design.md §8 (Part-VIII drift-guard expansion):
 *   (a) Every `<!-- TENSOR-RULE: <id> -->` marker in Part-VIII MUST be
 *       referenced by at least one *.test.ts file.
 *   (b) Every `TENSOR-RULE: <id>` reference in tests MUST correspond to a
 *       real marker in Part-VII OR Part-VIII.
 *
 * Implementation mirrors tests/dimensional/tensor-spec-vs-impl.test.ts
 * — same in-process file enumeration (no shell-out, Windows-safe).
 *
 * This checker may describe markers in examples. They still participate in
 * orphan detection but never count as implementing tests.
 */

import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync, statSync } from 'fs';
import { resolve, join } from 'path';

const SPEC_PART_VII = resolve(
  __dirname,
  '../../docs/specification/Part-VII-Tensor-Algebra.md',
);
const SPEC_PART_VIII = resolve(
  __dirname,
  '../../docs/specification/Part-VIII-Metric-Layer.md',
);
const CHECKER = resolve(__dirname, 'part-viii-spec-vs-impl.test.ts');
const TESTS_DIR = resolve(__dirname, '..');

const SPEC_MARKER_RE = /<!-- TENSOR-RULE: ([\w-]+) -->/g;
const TEST_REF_RE = /TENSOR-RULE: ([\w-]+)/g;

function extractSpecRules(specPath: string): string[] {
  const text = readFileSync(specPath, 'utf-8');
  const ids: string[] = [];
  let m: RegExpExecArray | null;
  SPEC_MARKER_RE.lastIndex = 0;
  while ((m = SPEC_MARKER_RE.exec(text)) !== null) ids.push(m[1]);
  return ids;
}

function listTestFiles(root: string): string[] {
  const out: string[] = [];
  for (const entry of readdirSync(root)) {
    const full = join(root, entry);
    const stat = statSync(full);
    if (stat.isDirectory()) {
      out.push(...listTestFiles(full));
    } else if (entry.endsWith('.test.ts')) {
      out.push(full);
    }
  }
  return out;
}

function indexTestReferences(
  sources: Iterable<readonly [string, string]>,
): { coverage: Map<string, string[]>; orphans: string[] } {
  const refs = new Map<string, string[]>();
  const orphans: string[] = [];
  for (const [file, text] of sources) {
    let m: RegExpExecArray | null;
    TEST_REF_RE.lastIndex = 0;
    while ((m = TEST_REF_RE.exec(text)) !== null) {
      const id = m[1];
      if (!allValidRules.has(id)) orphans.push(`${id} (referenced in: ${file})`);
      if (file === CHECKER) continue;
      const existing = refs.get(id) ?? [];
      if (!existing.includes(file)) existing.push(file);
      refs.set(id, existing);
    }
  }
  return { coverage: refs, orphans };
}

const partVIIIRules = extractSpecRules(SPEC_PART_VIII);
const partVIIRules = extractSpecRules(SPEC_PART_VII);
const allValidRules = new Set([...partVIIRules, ...partVIIIRules]);
function* testSources(): Iterable<readonly [string, string]> {
  for (const file of listTestFiles(TESTS_DIR)) yield [file, readFileSync(file, 'utf-8')];
}

describe('Part-VIII spec ↔ implementation drift guard', () => {
  const { coverage: testRefs, orphans } = indexTestReferences(testSources());

  it('does not credit a checker example when the metric test loses its reference', () => {
    const id = 'pderiv-of-metric-composes';
    expect(partVIIIRules).toContain(id);
    const marker = `TENSOR-RULE: ${id}`;
    const implementation = resolve(__dirname, 'covariant-derivative-preview.test.ts');
    const real = readFileSync(implementation, 'utf-8');
    expect(real).toContain(marker);
    const fixture = (text: string) => indexTestReferences([
      [CHECKER, `/** ${marker} */`],
      [implementation, text],
    ]);
    expect(fixture(real.replaceAll(marker, '')).coverage.has(id)).toBe(false);
    expect(fixture(real).coverage.get(id)).toEqual([implementation]);
    const orphan = `${id}-unknown`;
    expect(indexTestReferences([[CHECKER, `${marker}-unknown`]]).orphans)
      .toEqual([`${orphan} (referenced in: ${CHECKER})`]);
  });

  it('Part-VIII has at least 19 TENSOR-RULE markers (skeleton baseline)', () => {
    expect(partVIIIRules.length).toBeGreaterThanOrEqual(19);
  });

  it.each(partVIIIRules.map((id) => [id]))(
    'spec rule %s is referenced in at least one test file',
    (id) => {
      const refs = testRefs.get(id);
      expect(refs, `Part-VIII TENSOR-RULE "${id}" has no test reference`).toBeDefined();
      expect(refs!.length).toBeGreaterThan(0);
    },
  );

  it('every TENSOR-RULE reference in tests matches a real marker in Part-VII or Part-VIII', () => {
    expect(orphans, `Test references to nonexistent TENSOR-RULE markers:\n${orphans.join('\n')}`).toEqual([]);
  });
});
