/**
 * `formalRefCarriers()` is the one list of reference carriers: every atlas
 * bridge, every catalog row, and every canonical equation whose id is a
 * manifest key. The manifest check reads it. Tests 1, 3, 4, 5 and 6 fail when the
 * canonical part of the list is dropped or widened. Tests 2 and 7 check
 * that physjsManifestProblems reports an unresolved key.
 */

import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { ATLAS_FAMILIES } from '../../src/atlas/families.js';
import { formalRefCarriers } from '../../src/atlas/formal-ref-carriers.js';
import { physjsManifestProblems, physjsTheorem, type PhysjsManifestFile } from '../../src/atlas/physjs-ref.js';
import { BRIDGE_EQUATIONS } from '../../src/bridges/index.js';
import { DIMENSIONAL_CLASSICS } from '../../src/canonical/entries/dimensional-classics.js';
import { CANONICAL_EQUATIONS, canonicalById } from '../../src/canonical/registry.js';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const manifest = JSON.parse(readFileSync(resolve(root, 'formal/lean/manifest.json'), 'utf8')) as PhysjsManifestFile;

describe('formalRefCarriers', () => {
  it('leaves the real manifest with no problem', () => {
    expect(physjsManifestProblems({ manifest, bridges: formalRefCarriers() })).toEqual([]);
  });

  it('physjsManifestProblems reports a manifest key that names no bridge and no canonical record', () => {
    const extra = {
      ...manifest,
      entries: [...manifest.entries, { ...manifest.entries[0]!, key: 'CE-no-such-record', bridgeId: 'CE-no-such-record' }],
    };
    expect(physjsManifestProblems({ manifest: extra, bridges: formalRefCarriers() }).join('\n')).toContain(
      "manifest key 'CE-no-such-record' does not resolve to a bridge",
    );
  });

  it('holds no carrier for a canonical equation with no manifest entry', () => {
    expect(canonicalById('CE-newton-second-law')).toBeDefined();
    expect(formalRefCarriers().some((c) => c.id === 'CE-newton-second-law')).toBe(false);
  });

  it('gives the pendulum record a reviewed derivation-step reference', () => {
    const carrier = formalRefCarriers().find((c) => c.id === 'CE-pendulum-period');
    expect(carrier?.formalRef?.system).toBe('lean4-physjs');
    expect(carrier?.formalRef?.kind).toBe('derivation-step');
    expect(carrier?.formalRef?.fidelity).toBe('reviewed-manifest');
  });

  it('gives every dimensional classic a reviewed derivation-step carrier', () => {
    // The set comes from the classics file, not from the generated table, so a classic with no row in the
    // generated table fails here. Every entry of the classics file is 'dimensional'. Seven other canonical
    // records are 'dimensional' too (CE-fermi-energy, CE-fermi-velocity, CE-debye-frequency, CE-lc-resonance,
    // CE-sound-speed, CE-simple-harmonic-frequency, CE-mb-most-probable-speed); they are not classics.
    const classics = DIMENSIONAL_CLASSICS;
    expect(classics).toHaveLength(9);
    const carriers = formalRefCarriers();
    for (const classic of classics) {
      const carrier = carriers.find((c) => c.id === classic.id);
      expect(carrier?.formalRef?.kind, classic.id).toBe('derivation-step');
      expect(carrier?.formalRef?.fidelity, classic.id).toBe('reviewed-manifest');
    }
    // At this pin the canonical carriers are exactly the nine classics.
    const classicIds = new Set(classics.map((e) => e.id));
    for (const carrier of carriers.filter((c) => canonicalById(c.id) !== undefined)) {
      expect(classicIds.has(carrier.id), carrier.id).toBe(true);
    }
  });

  it('counts atlas bridges, catalog rows and canonical manifest keys, each once', () => {
    const atlas = ATLAS_FAMILIES.flatMap((family) => family.bridges).length;
    const canonical = CANONICAL_EQUATIONS.filter((e) => physjsTheorem(e.id) !== undefined).length;
    expect(canonical).toBeGreaterThan(0);
    expect(formalRefCarriers()).toHaveLength(atlas + BRIDGE_EQUATIONS.length + canonical);
    const ids = formalRefCarriers().map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('physjsManifestProblems reports the canonical key when no canonical carrier is passed', () => {
    const withoutCanonical = formalRefCarriers().filter((c) => canonicalById(c.id) === undefined);
    expect(physjsManifestProblems({ manifest, bridges: withoutCanonical }).join('\n')).toContain(
      "manifest key 'CE-pendulum-period' does not resolve to a bridge",
    );
  });
});

import { orderObligations, verificationPilot } from '../../src/atlas/formal-ref-carriers.js';

describe('the verification pilot', () => {
  it('derives transitive prerequisites, stale downstream reviews and independent work', () => {
    const tasks = [
      { id: 'chain', requires: ['lc'], claim: 'approximate' },
      { id: 'lc', requires: ['time'], claim: 'spring' },
      { id: 'rlc', requires: ['time'], claim: 'damped' },
      { id: 'time', requires: [], claim: 't → αt' },
      { id: 'other', requires: [], claim: 'limit' },
    ];
    const rows = orderObligations(tasks);
    const frozen = Object.fromEntries(rows.map(r => [r.id, r.version]));
    expect(rows[0].id).toBe('time');
    expect(rows[0].unlocks.sort()).toEqual(['chain', 'lc', 'rlc']);
    expect(orderObligations(tasks, frozen).every(t => t.review === 'unchanged')).toBe(true);
    tasks[3].claim = 't → t/α';
    const next = orderObligations(tasks, frozen);
    expect(next.filter(r => r.review === 'stale').map(r => r.id).sort()).toEqual(['chain', 'lc', 'rlc', 'time']);
    expect(next.find(r => r.id === 'other')!.review).toBe('unchanged');
  });

  it('counts a shared downstream claim once and follows prerequisites only forward', () => {
    const ordered = orderObligations([
      { id: 'joint', requires: ['left', 'right'] },
      { id: 'left', requires: ['base'] }, { id: 'right', requires: ['base'] },
      { id: 'base', requires: [] }, { id: 'isolated', requires: [] },
    ]);
    const targets = Object.fromEntries(ordered.map(row => [row.id, row.unlocks]));
    expect(targets).toEqual({ base: ['joint', 'left', 'right'], left: ['joint'], right: ['joint'], joint: [], isolated: [] });
  });

  it('breaks equal-work ties by review risk without changing the claim or clearing a blocker', () => {
    const tasks = [
      { id: 'a', requires: [], risk: 'replay' },
      { id: 'b', requires: [], risk: 'scope' },
      { id: 'c', requires: [], risk: 'identification' },
      { id: 'blocked', requires: [], risk: 'identification', blocker: 'missing physical law' },
    ] as const;
    const first = orderObligations(tasks);
    expect(first.map(row => row.id)).toEqual(['c', 'b', 'a', 'blocked']);
    const frozen = Object.fromEntries(first.map(row => [row.id, row.version]));
    const next = orderObligations(tasks.map(row => row.id === 'c' ? { ...row, risk: 'replay' as const } : row), frozen);
    expect(next.map(row => row.id)).toEqual(['b', 'a', 'c', 'blocked']);
    expect(next.every(row => row.review === 'unchanged')).toBe(true);
    expect(next.at(-1)?.state).toBe('blocked');
  });

  it('keeps dependencies, maturity, reuse and effort ahead of the review tie-break', () => {
    const tasks = [
      { id: 'child', requires: ['parent'], risk: 'identification', maturity: 'conditional' },
      { id: 'derive', requires: [], risk: 'identification', effort: 'derive' },
      { id: 'replay', requires: [], risk: 'replay', effort: 'check' },
      { id: 'parent', requires: [], risk: 'replay', effort: 'derive' },
    ] as const;
    expect(orderObligations(tasks).map(row => row.id)).toEqual(['parent', 'replay', 'derive', 'child']);
  });

  it('rejects unknown, duplicated and circular justification independently of imports', () => {
    const a = { id: 'a', requires: ['b'] };
    expect(() => orderObligations([a])).toThrow(/missing.*b/);
    expect(() => orderObligations([a, a])).toThrow(/duplicate.*a/);
    expect(() => orderObligations([a, { id: 'b', requires: ['a'] }])).toThrow(/a.*b.*a/);
    const chain = orderObligations([{id:'a', requires:[], blocker:'unknown law'}, {id:'b', requires:['a']}]);
    expect(chain[1].blockedBy).toEqual(['a']);
  });

  it('keeps the catalog, proposals and partial statements separate', () => {
    const v = verificationPilot();
    expect(v.catalog.length).toBe(BRIDGE_EQUATIONS.length);
    const snapshot = readFileSync(resolve(root, 'tests/cli/golden/discover-derive.txt'), 'utf8');
    expect(v.proposals.items.map(p => p.id)).toEqual([...snapshot.matchAll(/^  (IC-\S+)$/gm)].map(m => m[1]));
    expect(v.queue.every(task => task.review === 'unchanged')).toBe(true);
    expect(v.proposals.items.every(p => p.status === 'unadjudicated')).toBe(true);
    expect(v.queue.find(q => q.id === 'be-58')!.requires).toContain('nyquist-limit');
    const transport = v.queue.find(q => q.id === 'be-61')!;
    expect(transport.blockedBy).toEqual([]);
    expect(transport.requires).toEqual(['sommerfeld-integral']);
    expect(transport.mathematics).toContain('PhysJS.Sommerfeld.elastic_lorenz_limit');
    expect(transport.finding).toMatchObject({ issue: 931, outcome: 'conditional' });
    expect(v.queue.find(q => q.id === 'time-map')!.unlocks).toContain('ab-damped-rlc');
    expect(v.composition.kind).toBe('bound');
  });
});
