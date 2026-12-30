/**
 * `upt atlas` (Atlas Phase 6, S6.5) — and Eve E6's check: "no output hides a
 * qualification", verified on three bridges against their source records.
 *
 * Also pins the two pre-existing single-family defects fixed alongside it:
 * `upt regime` and `upt path` searched the oscillator family only.
 */

import { describe, expect, it } from 'vitest';
import { runCli } from '../../src/cli/main.js';
import { ATLAS_FAMILIES } from '../../src/atlas/families.js';
import type { AtlasBridge } from '../../src/atlas/types.js';
import { catalogFormalRef } from '../../src/atlas/catalog-formal-ref.js';
import { BRIDGE_EQUATIONS } from '../../src/bridges/index.js';

async function run(argv: string[]): Promise<{ code: number; out: string; err: string }> {
  const out: string[] = [];
  const err: string[] = [];
  const code = await runCli(argv, {
    out: (s: string) => out.push(s),
    err: (s: string) => err.push(s),
    write: (s: string) => out.push(s),
  } as never);
  return { code, out: out.join('\n'), err: err.join('\n') };
}

const bridge = (id: string): AtlasBridge =>
  ATLAS_FAMILIES.flatMap((f) => f.bridges).find((b) => b.id === id)!;

describe('upt atlas — listing', () => {
  it('lists every bridge of every family', async () => {
    const r = await run(['atlas']);
    expect(r.code).toBe(0);
    for (const b of ATLAS_FAMILIES.flatMap((f) => f.bridges)) expect(r.out).toContain(b.id);
    expect(r.out).toContain('20 atlas bridges across 3 families');
  });

  it('an unknown id is an error, not an empty report', async () => {
    const r = await run(['atlas', 'ab-no-such-bridge']);
    expect(r.code).not.toBe(0);
    expect(r.err).toContain('unknown bridge');
  });
});

describe('catalog formalRef — upt atlas be-<n>', () => {
  const withRef = BRIDGE_EQUATIONS.filter((e) => catalogFormalRef(e.id) !== undefined);

  it('the catalog has formalRefs to look up (otherwise the next tests pass vacuously)', () => {
    expect(withRef.length).toBeGreaterThan(0);
    expect(withRef.some((e) => e.id === 16)).toBe(true);
    expect(withRef.some((e) => e.id === 13)).toBe(true);
    expect(BRIDGE_EQUATIONS.some((e) => catalogFormalRef(e.id) === undefined)).toBe(true);
  });

  it('upt atlas be-16 prints that catalog formalRef and does not call it an unknown bridge', async () => {
    const entry = BRIDGE_EQUATIONS.find((e) => e.id === 16)!;
    const ref = catalogFormalRef(16)!;
    const r = await run(['atlas', 'be-16']);
    expect(r.code).toBe(0);
    expect(r.err).not.toContain('unknown bridge');
    expect(r.out).toContain('catalog equation');
    expect(r.out).toContain(entry.name);
    expect(r.out).toContain(ref.statement);
    expect(r.out).toContain(ref.covers);
    expect(r.out).toContain(`kind: ${ref.kind}`);
    expect(r.out).toContain(ref.url);
    expect(r.out).not.toContain('formally-proved-property');
  });

  it('BE-16 is found with either letter case', async () => {
    const ref = catalogFormalRef(16)!;
    const r = await run(['atlas', 'BE-16']);
    expect(r.code).toBe(0);
    expect(r.out).toContain(ref.statement);
  });

  it('every catalog id with a formalRef prints that reference', async () => {
    for (const entry of withRef) {
      const ref = catalogFormalRef(entry.id)!;
      const r = await run(['atlas', `be-${entry.id}`]);
      expect(r.code, `be-${entry.id}`).toBe(0);
      expect(r.out, `be-${entry.id} statement`).toContain(ref.statement);
      expect(r.out, `be-${entry.id} covers`).toContain(ref.covers);
      expect(r.out, `be-${entry.id} name`).toContain(entry.name);
    }
  });

  it('be-13 prints the name beside the covers line that declines Jacobson\'s derivation', async () => {
    const entry = BRIDGE_EQUATIONS.find((e) => e.id === 13)!;
    const r = await run(['atlas', 'be-13']);
    expect(r.code).toBe(0);
    expect(r.out).toContain(entry.name);
    expect(r.out).toContain("not Jacobson's thermodynamic derivation");
  });

  it('a catalog id with no formalRef names that absence and is not an unknown atlas bridge', async () => {
    const bare = BRIDGE_EQUATIONS.find((e) => catalogFormalRef(e.id) === undefined)!;
    const r = await run(['atlas', `be-${bare.id}`]);
    expect(r.code).not.toBe(0);
    expect(r.err).not.toContain('unknown bridge');
    expect(r.err).toContain(`be-${bare.id}`);
    expect(r.err).toContain('no formalRef');
  });

  it('--json carries the stored catalog formalRef', async () => {
    const entry = BRIDGE_EQUATIONS.find((e) => e.id === 16)!;
    const ref = catalogFormalRef(16)!;
    const r = await run(['atlas', 'be-16', '--json']);
    expect(r.code).toBe(0);
    const env = JSON.parse(r.out) as {
      result: { source: string; id: string; name: string; formalRef: { statement: string; covers: string } };
    };
    expect(env.result.source).toBe('catalog');
    expect(env.result.id).toBe('be-16');
    expect(env.result.name).toBe(entry.name);
    expect(env.result.formalRef.statement).toBe(ref.statement);
    expect(env.result.formalRef.covers).toBe(ref.covers);
  });

  it('--run does not apply to a catalog formalRef', async () => {
    const r = await run(['atlas', 'be-16', '--run']);
    expect(r.code).not.toBe(0);
    expect(r.err).toContain('--run');
  });
});

describe('Eve E6 — no output hides a qualification (three bridges vs their source records)', () => {
  // An approximation with a bound and a formalRef; an exact equivalence with an
  // EMPTY regime and no counterexample; a two-premise hyperedge.
  for (const id of ['ab-pendulum-linear', 'ab-heat-diffusion', 'ab-sound-speed']) {
    it(`${id}: every side condition, inequality, witness, counterexample and citation is printed`, async () => {
      const b = bridge(id);
      const r = await run(['atlas', id]);
      expect(r.code).toBe(0);
      expect(r.out).toContain(b.relation);
      expect(r.out).toContain(b.transformation);
      for (const p of b.premises) expect(r.out).toContain(p);
      for (const s of b.sideConditions) expect(r.out).toContain(s);
      for (const i of b.regime.inequalities) expect(r.out).toContain(`${i.group} ${i.op} ${i.bound}`);
      for (const s of b.preserves) expect(r.out).toContain(s);
      for (const s of b.doesNotPreserve) expect(r.out).toContain(s);
      for (const w of b.witnesses) expect(r.out).toContain(w.id);
      for (const c of b.counterexamples) expect(r.out).toContain(c.description);
      for (const c of b.citations) expect(r.out).toContain(c);
      if (b.bound !== undefined) {
        expect(r.out).toContain(b.bound.horizon);
        expect(r.out).toContain(b.bound.domain);
      }
      expect(r.out).toContain(`review status: ${b.reviewStatus}`);
      expect(r.out).toContain('not an evidence tag');
    });
  }

  it('an EMPTY section is printed as empty, never omitted', async () => {
    const r = await run(['atlas', 'ab-heat-diffusion']);
    expect(r.out).toContain('VACUOUS');
    expect(r.out).toMatch(/counterexamples:\n {2}none stated/);
    expect(r.out).toMatch(/bound:\n {2}none stated/);
    expect(r.out).toContain('none — no checked counterpart is recorded');
  });

  it('formally-proved is shown WITH its scope: the statement only, not the bound', async () => {
    const r = await run(['atlas', 'ab-pendulum-linear']);
    expect(r.out).toContain('formally-proved (derived from formalRef): YES');
    expect(r.out).toContain('covers: the transformation, not bound.delta — covers its statement only');
  });

  it('--json carries the same qualifications', async () => {
    const r = await run(['atlas', 'ab-sound-speed', '--json']);
    const env = JSON.parse(r.out) as { result: { premises: unknown[]; sideConditions: string[] } };
    expect(env.result.premises).toHaveLength(2);
    expect(env.result.sideConditions).toEqual([...bridge('ab-sound-speed').sideConditions]);
  });
});

describe('the single-family defects, fixed', () => {
  it('upt regime accepts the diffusion family (it used to reject every family but oscillators)', async () => {
    const r = await run(['regime', 'diffusion', '--at', 'dt · t^-1=0.001']);
    expect(r.code).toBe(0);
    expect(r.out).toContain('ab-walk-diffusion');
  });

  it('upt path searches the waves family', async () => {
    const r = await run(['path', 'model-stiff-string', 'model-string']);
    expect(r.code).toBe(0);
    expect(r.out).toContain('ab-stiff-string');
  });
});

describe('upt atlas verification', () => {
  const proposal = 'IC-erasure-energy--photon-energy--nu';
  it('reports a dependency queue and distinct discovery and catalog inventories', async () => {
    const r = await run(['atlas', '--verification', '--json']);
    expect(r.code, r.err).toBe(0);
    const { result } = JSON.parse(r.out);
    expect(result.catalog).toHaveLength(BRIDGE_EQUATIONS.length);
    expect(result.proposals.items.find((p: {id: string}) => p.id === proposal).status).toBe('unadjudicated');
    const count = result.queue.find((q: {id: string}) => q.id === 'single-photon-emission');
    expect(count.finding).toMatchObject({ issue: 932, outcome: 'refuted' });
    expect(count.mathematics).toContain('PhysJS.Landauer.photon_count_counterexample');
    expect(count.requires).toEqual([proposal]);
    expect(result.queue.find((q: {id: string}) => q.id === proposal).risk).toBe('identification');
    expect(result.queue.find((q: {id: string}) => q.id === 'ab-pendulum-linear').risk).toBe('scope');
    expect(result.queue.find((q: {id: string}) => q.id === 'time-map').risk).toBe('replay');
    expect(result.composition.kind).toBe('bound');
    const text = await run(['atlas', '--verification']);
    expect(text.out).toContain('wrong_dictionary_plus_one');
    expect(text.out).toContain('#932 refuted');
    expect(text.out).toContain('Device-specific emission needs a separate model and measurements.');
    expect(text.out).toContain('#931 conditional');
    expect(text.out).toContain('definition unchanged');
    expect(text.out).toContain('review risk: identification');
    expect(text.out).toContain('rejected as a coincidence');
    expect(text.out).not.toContain('[object Object]');
  });

  it('emits only the supported Lean input and refuses incompatible views', async () => {
    const result = await run(['atlas', proposal, '--lean-target']);
    expect(result.code, result.err).toBe(0);
    expect(result.out).toMatch(/^import lean.Landauer/);
    expect(result.out).toContain('identify : E_min = E_ph');
    for (const args of [['--lean-target'], ['--verification', '--run'], ['--verification', 'be-11'],
      ['--lean-target', 'be-58'], ['--lean-target', proposal, '--json']]) {
      const failure = await run(['atlas', ...args]);
      expect(failure.code).not.toBe(0);
      expect(failure.out).not.toContain('import lean.');
    }
  });
});
