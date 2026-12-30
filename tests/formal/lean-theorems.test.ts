/**
 * The Lean proofs live in this repository (11.0.0). Every theorem a catalog or
 * atlas record names is declared in the file the theorem map gives for it, in
 * this tree's `lean/`, and the aggregator `lean.lean` imports every file there,
 * so the CI `lake build` and axiom audit cover each one. `lean/` is not in the
 * npm package.
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { declaredTheorems, kindLineProblems } from '../../scripts/lean-index.js';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const theoremFiles = (JSON.parse(readFileSync(resolve(root, 'formal/lean/theorem-files.json'), 'utf-8')) as { files: Record<string, string> }).files;
type ManifestEntry = { key: string; theorem: string; kind: string } & Record<string, unknown>;
const manifest = JSON.parse(readFileSync(resolve(root, 'formal/lean/manifest.json'), 'utf-8')) as {
  toolchain: string;
  mathlib: string;
  physlib: string;
  entries: ManifestEntry[];
};
const read = (path: string): string => readFileSync(resolve(root, path), 'utf-8');

describe('lean/ holds every theorem a record names', () => {
  it('maps at least one theorem (the scan is not vacuous)', () => {
    expect(Object.keys(theoremFiles).length).toBeGreaterThan(100);
  });

  it('each named theorem is declared in its file under lean/', () => {
    const missing: string[] = [];
    const cache = new Map<string, readonly string[]>();
    for (const [theorem, file] of Object.entries(theoremFiles)) {
      const path = resolve(root, file);
      if (!existsSync(path)) {
        missing.push(`${theorem}: ${file} does not exist`);
        continue;
      }
      let declared = cache.get(file);
      if (declared === undefined) {
        declared = declaredTheorems(readFileSync(path, 'utf-8'));
        cache.set(file, declared);
      }
      if (!declared.includes(theorem)) missing.push(`${theorem}: not declared in ${file}`);
    }
    expect(missing).toEqual([]);
  });

  it('lean.lean reaches every file in lean/, directly or through an import, so CI builds and audits each', () => {
    const importsOf = (path: string): string[] =>
      readFileSync(path, 'utf-8')
        .split(/\r?\n/)
        .map((line) => /^import lean\.(\w+)\s*$/.exec(line)?.[1])
        .filter((name): name is string => name !== undefined);
    const files = readdirSync(resolve(root, 'lean'))
      .filter((name) => name.endsWith('.lean'))
      .map((name) => name.slice(0, -'.lean'.length));
    const reached = new Set<string>();
    const queue = importsOf(resolve(root, 'lean.lean'));
    while (queue.length > 0) {
      const name = queue.pop()!;
      if (reached.has(name)) continue;
      reached.add(name);
      expect(files, `lean.${name} is imported but lean/${name}.lean does not exist`).toContain(name);
      queue.push(...importsOf(resolve(root, 'lean', `${name}.lean`)));
    }
    expect(files.filter((name) => !reached.has(name))).toEqual([]);
  });

  it('lean/ is not shipped in the npm package', () => {
    const pkg = JSON.parse(readFileSync(resolve(root, 'package.json'), 'utf-8')) as { files: string[] };
    expect(pkg.files.some((entry) => entry === 'lean' || entry.startsWith('lean/') || entry.startsWith('lean.'))).toBe(false);
  });

  it('each manifest kind is the kind line of the file that declares its theorem, nested statements included', () => {
    expect(kindLineProblems(manifest, theoremFiles, read)).toEqual([]);
  });

  it('CONTROL: a changed kind, a changed nested kind, and a missing kind line are each reported', () => {
    const bridge = manifest.entries.find((entry) => entry.kind === 'bridge')!;
    const withNested = manifest.entries.find((entry) => typeof entry['planeWave'] === 'object')!;
    const change = (key: string, edit: (entry: ManifestEntry) => ManifestEntry) => ({
      ...manifest,
      entries: manifest.entries.map((entry) => (entry.key === key ? edit(entry) : entry)),
    });
    const file = theoremFiles[bridge.theorem]!;
    expect(kindLineProblems(change(bridge.key, (e) => ({ ...e, kind: 'property' })), theoremFiles, read)).toEqual([
      `${bridge.key}: manifest kind 'property', ${file} says 'Bridge.'`,
    ]);
    const nested = withNested['planeWave'] as { theorem: string; kind: string };
    expect(
      kindLineProblems(change(withNested.key, (e) => ({ ...e, planeWave: { ...nested, kind: 'bridge' } })), theoremFiles, read),
    ).toEqual([`${withNested.key}.planeWave: manifest kind 'bridge', ${theoremFiles[nested.theorem]} says 'Derivation step.'`]);
    const stripped = (path: string) => (path === file ? read(path).replace(`\`${bridge.key}\`. Bridge.`, 'Bridge.') : read(path));
    expect(kindLineProblems(manifest, theoremFiles, stripped)).toEqual([
      `${bridge.key}: ${file} has 0 kind lines for it, expected one ('Bridge.')`,
    ]);
  });

  it('CONTROL: a canonical-equation key CE-<id> has a kind line, and a wrong word on it is reported', () => {
    const ce = { ...manifest, entries: [{ key: 'CE-sample-id', theorem: 'Sample.thm', kind: 'derivation-step' }] };
    const files = { 'Sample.thm': 'lean/Sample.lean' };
    const doc = (word: string) => () => `/-!
\`CE-sample-id\`. ${word}.
-/
`;
    expect(kindLineProblems(ce, files, doc('Derivation step'))).toEqual([]);
    expect(kindLineProblems(ce, files, doc('Bridge'))).toEqual([
      "CE-sample-id: manifest kind 'derivation-step', lean/Sample.lean says 'Bridge.'",
    ]);
    expect(kindLineProblems(ce, files, () => '/-! no line -/')).toEqual([
      "CE-sample-id: lean/Sample.lean has 0 kind lines for it, expected one ('Derivation step.')",
    ]);
  });
});

import { verificationPilot } from '../../src/atlas/formal-ref-carriers.js';
import { executedAudit, pilotStatements } from '../../scripts/lean-index.js';

describe('an executed Lean audit is required for the reviewed inputs', () => {
  const run = {
    id: 123, head_sha: 'a'.repeat(40), head_branch: 'master', event: 'push', run_attempt: 2,
    path: '.github/workflows/ci.yml', conclusion: 'success',
  };
  const job = {
    id: 456, run_id: 123, run_attempt: 2, head_sha: run.head_sha,
    name: 'lake build and axiom audit', conclusion: 'success',
    steps: [{ name: 'Build and axiom audit', conclusion: 'success' }],
  };
  const pins = { reviewed: 'c'.repeat(64), current: 'c'.repeat(64), built: 'd'.repeat(64), local: 'd'.repeat(64) };
  it('binds a completed build to the exact run attempt and source revision', () => {
    expect(executedAudit(run, [job], pins)).toMatchObject({ revision: run.head_sha, job: 456, attempt: 2 });
  });
  it('rejects skipped steps, empty jobs, stale workflow results and changed inputs', () => {
    for (const jobs of [[], [job, job], [{ ...job, steps: [] }], [{ ...job, conclusion: 'failure' }],
      [{ ...job, steps: [{ ...job.steps[0], conclusion: 'skipped' }] }],
      [{ ...job, head_sha: 'b'.repeat(40) }], [{ ...job, run_attempt: 1 }], [{ ...job, run_id: 99 }]]) {
      expect(() => executedAudit(run, jobs, pins)).toThrow();
    }
    for (const change of [{ path: 'fork.yml' }, { conclusion: 'failure' }, { event: 'pull_request' }]) {
      expect(() => executedAudit({ ...run, ...change }, [job], pins)).toThrow();
    }
    for (const change of [{ local: 'e'.repeat(64) }, { current: 'f'.repeat(64) }, { current: '', reviewed: '' }]) {
      expect(() => executedAudit(run, [job], { ...pins, ...change })).toThrow();
    }
  });
});

describe('physical interpretations in the verification report', () => {
  it('binds each finding to a scoped model, real declarations and a separate review', () => {
    const { queue } = verificationPilot();
    const findings = queue.filter(task => task.finding);
    const receipt = pilotStatements(queue, read);
    expect(findings.map(task => task.finding!.issue).sort()).toEqual([928, 929, 930, 931, 932]);
    for (const task of findings) {
      const { review, limitation, outcome } = task.finding!;
      expect(task.state).toBe('ready');
      expect(task.premises.length).toBeGreaterThan(0);
      expect(limitation).toBeTruthy();
      expect(read(review)).toContain('/issues/' + task.finding!.issue);
      expect(outcome).toBe(task.id === 'single-photon-emission' ? 'refuted' : 'conditional');
      expect(receipt.find(row => row.id === task.id)?.finding).toEqual(task.finding);
      expect(() => pilotStatements([{ ...task, mathematics: [] }], read)).toThrow(/No declarations/);
      expect(() => pilotStatements([task], () => '')).toThrow(/Missing checked declaration/);
    }
  });
});
