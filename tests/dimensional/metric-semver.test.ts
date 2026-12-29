import { describe, it, expect } from 'vitest';
import { readFileSync } from 'fs';
import { resolve } from 'path';

describe('v030-additive-semver-minor-bump (TENSOR-RULE)', () => {
  // TENSOR-RULE: v030-additive-semver-minor-bump
  // v0.3.1 audit fix: previously this rule was satisfied by an orphan-anchor
  // JSDoc comment in this file; the rule had no real test backing. The two
  // assertions below give the rule a concrete runtime check.
  it('package.json version is the newest released CHANGELOG heading', () => {
    // The version is written once, in package.json, by the release change,
    // which also adds the `## [X.Y.Z] - date` heading. This test holds the
    // two equal instead of repeating the number. The literal per-release
    // version this test used to hold, and its history of earlier versions,
    // are the record from before 9.0.0; the CHANGELOG is that history.
    // A 0.x version fails this check.
    const pkg = JSON.parse(
      readFileSync(resolve(__dirname, '../../package.json'), 'utf-8'),
    ) as { version: string };
    const changelog = readFileSync(resolve(__dirname, '../../CHANGELOG.md'), 'utf-8');
    const newest = /^## \[(\d+\.\d+\.\d+)\] - \d{4}-\d{2}-\d{2}$/m.exec(changelog)?.[1];
    expect(newest).toBeDefined();
    expect(pkg.version).toBe(newest);
    expect(pkg.version).not.toMatch(/^0\./);
  });

  it('Part-VIII §VIII.11 marker exists in the spec', () => {
    const spec = readFileSync(
      resolve(__dirname, '../../docs/specification/Part-VIII-Metric-Layer.md'),
      'utf-8',
    );
    expect(spec).toContain('TENSOR-RULE: v030-additive-semver-minor-bump');
  });
});
