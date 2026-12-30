/**
 * The one list of records that can carry a formal reference.
 *
 * The Lean manifest check, the generated-table check, the proof-target check
 * and the axiom gate each need this list. Before, each check built its own
 * copy of the list. This module is the one copy. A canonical equation is a carrier when
 * its id is a manifest key. The pilot joins these records to the discovery
 * run and shows which claims still lack physical justification.
 *
 * @module atlas/formal-ref-carriers
 */

import { catalogEntries, catalogEdgeKey } from '../bridges/catalog-load.js';
import { memoryGraph } from '../core/memory-graph.js';
import { sha256Hex } from '../core/hash.js';
import { describeDerivedClaim } from '../composition/consequence.js';
import { combinedProposals } from '../composition/proposed-bridges.js';
import { BRIDGE_DAMPED_RLC, BRIDGE_SPRING_LC } from './oscillators/bridges-exact.js';
import { composePendulumPeriod } from './translation-registry.js';
import { emitProofTarget } from './proof-target.js';
import { PILOT_REVIEW } from './physjs-reviewed.js';
import { PHYSJS_ENTRIES, LEAN_TOOLCHAIN, LEAN_MATHLIB, LEAN_PHYSLIB } from './physjs-entries.generated.js';
import { BRIDGE_EQUATIONS } from '../bridges/index.js';
import { CANONICAL_EQUATIONS, canonicalById } from '../canonical/registry.js';
import type { FormalRef } from '../relations/types.js';
import { catalogFormalRef } from './catalog-formal-ref.js';
import { ATLAS_FAMILIES } from './families.js';
import { physjsFormalRef, physjsTheorem, physjsFidelity } from './physjs-ref.js';

/**
 * Every atlas bridge, every catalog row (`be-<n>`), and every canonical
 * equation whose id is a manifest key. A canonical equation with no manifest
 * entry has no carrier. No carrier lights an evidence tag.
 *
 * @internal
 */
export function formalRefCarriers(): readonly { readonly id: string; readonly formalRef?: FormalRef }[] {
  return [
    ...ATLAS_FAMILIES.flatMap((family) => family.bridges),
    ...BRIDGE_EQUATIONS.map((entry) => ({ id: `be-${entry.id}`, formalRef: catalogFormalRef(entry.id) })),
    ...CANONICAL_EQUATIONS.filter((entry) => physjsTheorem(entry.id) !== undefined).map((entry) => ({
      id: entry.id,
      formalRef: physjsFormalRef(entry.id),
    })),
  ];
}

/** A prerequisite edge means proof dependence. Imports and physical premises are descriptive. */
interface Obligation {
  readonly id: string;
  readonly requires: readonly string[];
  readonly blocker?: string;
  readonly maturity?: 'existing' | 'conditional' | 'open';
  readonly effort?: 'check' | 'derive' | 'research';
  /** What a reviewer could most easily overstate. Scheduling only. */
  readonly risk?: 'identification' | 'scope' | 'replay';
}

/**
 * Check the justification graph and compute a version over each claim and its ancestors.
 * Readiness only means prerequisites are available for checking. No evidence is issued.
 * @throws Error for duplicate ids, missing prerequisites or circular justification.
 * @internal
 */
export function orderObligations<T extends Obligation>(
  tasks: readonly T[], previouslyReviewed: Readonly<Record<string, string>> = {},
) {
  const nodes = new Map<string, T>();
  for (const task of tasks) {
    if (nodes.has(task.id)) throw new Error('duplicate obligation ' + task.id);
    nodes.set(task.id, task);
  }
  const versions = new Map<string, string>();
  const downstream = new Map<string, Set<string>>();
  const blockers = new Map<string, Set<string>>();
  const visit = (id: string, path: string[]): void => {
    const node = nodes.get(id);
    if (!node) throw new Error('missing prerequisite ' + [...path, id].join(' → '));
    if (path.includes(id)) throw new Error('circular justification ' + [...path, id].join(' → '));
    if (versions.has(id)) return;
    const blocked = new Set<string>(node.blocker ? [id] : []);
    for (const dep of node.requires) {
      visit(dep, [...path, id]);
      for (const reason of blockers.get(dep)!) blocked.add(reason);
    }
    blockers.set(id, blocked);
    // Changing the order of review does not change the statement or its prerequisites.
    const { risk: _risk, ...definition } = node;
    versions.set(id, sha256Hex(JSON.stringify([definition, node.requires.map(dep => versions.get(dep))])));
  };
  for (const id of nodes.keys()) visit(id, []);
  // A shared prerequisite can reach the same task along several routes.
  // Count each dependent once, never the starting obligation itself.
  const graph = memoryGraph([...nodes.keys()], tasks.flatMap(task =>
    task.requires.map(from => ({ from, to: task.id, relationType: 'prerequisite' }))));
  for (const id of nodes.keys()) {
    const reachable = new Set(graph.bfs(id, { direction: 'outgoing' }).nodes);
    reachable.delete(id);
    downstream.set(id, reachable);
  }

  // Choose only among dependency-ready rows. Prefer reusable checked work,
  // then higher fan-out, then smaller tasks. Break ties by checking physical
  // identifications before narrower scope questions and routine replays.
  const riskOrder = ['identification', 'scope', 'replay'];
  const pending = new Set(nodes.keys());
  const compare = (a: T, b: T) =>
    Number(blockers.get(a.id)!.size > 0) - Number(blockers.get(b.id)!.size > 0) ||
    ['existing', 'conditional', 'open'].indexOf(a.maturity ?? 'existing') -
      ['existing', 'conditional', 'open'].indexOf(b.maturity ?? 'existing') ||
    downstream.get(b.id)!.size - downstream.get(a.id)!.size ||
    ['check', 'derive', 'research'].indexOf(a.effort ?? 'check') -
      ['check', 'derive', 'research'].indexOf(b.effort ?? 'check') ||
    riskOrder.indexOf(a.risk ?? 'replay') - riskOrder.indexOf(b.risk ?? 'replay') ||
    a.id.localeCompare(b.id, 'en');
  const queue = [];
  while (pending.size) {
    const row = tasks.filter(t => pending.has(t.id) && t.requires.every(dep => !pending.has(dep))).sort(compare)[0]!;
    pending.delete(row.id);
    const version = versions.get(row.id)!;
    const previous = previouslyReviewed[row.id];
    const blockedBy = [...blockers.get(row.id)!];
    queue.push({
      ...row, version, blockedBy, unlocks: [...downstream.get(row.id)!].sort(),
      state: blockedBy.length ? 'blocked' : 'ready',
      review: !previous ? 'unreviewed' : version === previous ? 'unchanged' : 'stale',
    });
  }
  return queue;
}

interface PilotTask extends Obligation {
  readonly claim: string;
  readonly premises: readonly string[];
  readonly imports: readonly string[];
  readonly mathematics: readonly string[];
  readonly next: string;
  readonly source?: unknown;
  readonly maturity: NonNullable<Obligation['maturity']>;
  readonly effort: NonNullable<Obligation['effort']>;
  readonly risk: NonNullable<Obligation['risk']>;
}

/** Join manifest scope to the source record. An unrecorded model stays absent. */
function scope(id: string) {
  const statement = PHYSJS_ENTRIES.find(e => e.key === id);
  if (!statement) throw new Error('missing proof scope ' + id);
  return { statement, fidelity: physjsFidelity(id) };
}

/** Render the scoped Lean example directly from a fresh proposal, refusing unknown ids. @internal */
export function pilotLeanTarget(id: string): string {
  const item = combinedProposals().find(p => p.id === id);
  if (!item) throw new Error('No proposal with that id in the combined discovery run: ' + id);
  return emitProofTarget(item);
}

/**
 * Read-only verification worklist. Carrier references cover their manifest statements
 * only. No proposal is attached to a carrier or promoted by this report.
 * @internal
 */
export function verificationPilot(previouslyReviewed: Readonly<Record<string, string>> = PILOT_REVIEW.versions) {
  const pins = { toolchain: LEAN_TOOLCHAIN, mathlib: LEAN_MATHLIB, physlib: LEAN_PHYSLIB };
  const catalog = catalogEntries().map(entry => ({
    id: catalogEdgeKey(entry.id), name: entry.name, equation: entry.formula_latex, status: entry.status,
    proofStatus: entry.proofStatus, source: [entry.source_part, entry.source_section],
    references: entry.references, context: entry.context, dependencies: entry.dependencies,
    knownIssues: entry.known_issues, formal: entry.formalKey ? scope(entry.formalKey) : null,
  }));
  const derived = combinedProposals();
  const items = derived.map(p => ({
    id: p.id, status: p.status, formula: p.formulaLatex, source: p.derivedFrom,
    claim: describeDerivedClaim(p), alternatives: p.alsoDerivableFrom,
  }));
  const candidate = derived.find(p => p.id === 'IC-erasure-energy--photon-energy--nu');
  if (!candidate) throw new Error('Landauer proposal disappeared from the combined discovery run');
  const target = emitProofTarget(candidate);
  const composition = composePendulumPeriod();
  const tasks: PilotTask[] = [];
  const add = (task: Omit<PilotTask, 'maturity' | 'effort'>, maturity: PilotTask['maturity'] = 'existing') => {
    tasks.push({
      ...task, maturity, effort: maturity === 'existing' ? 'check' : maturity === 'conditional' ? 'derive' : 'research',
    });
  };
  add({
    id: 'time-map', risk: 'replay', requires: [], imports: ['lean.OscillatorDictionary'],
    claim: 'q(t) = β x(αt), i(t) = βα x′(αt), α = ω_target/ω_source',
    mathematics: ['PhysJS.OscillatorDictionary.deriv_comp_scale', 'PhysJS.OscillatorDictionary.deriv_deriv_comp_scale'],
    premises: ['Smooth unforced trajectories', 'Positive frequencies', 'β ≠ 0'],
    next: 'Check the forward map and inverse with the same clock convention.', source: pins,
  });
  for (const b of [BRIDGE_SPRING_LC, BRIDGE_DAMPED_RLC]) {
    const ref = scope(b.id);
    const models = ATLAS_FAMILIES.flatMap(f => f.models).filter(m => [...b.premises, b.conclusion].includes(m.id));
    add({
      id: b.id, risk: 'replay', requires: ['time-map'], imports: ['lean.OscillatorDictionary'],
      mathematics: [ref.statement.theorem], claim: b.relation + ' on the recorded domain',
      premises: [...b.sideConditions, b.id === BRIDGE_SPRING_LC.id ? 'Lossless LC' : 'b,R > 0 with equal damping ratios'],
      source: { ref, models, bridge: b }, next: 'Replay the dictionary and its wrong-clock control.',
    });
  }
  add({
    id: 'ab-pendulum-linear', risk: 'scope', claim: 'Transport relative period error for a release from rest.',
    requires: [], imports: [], mathematics: [], premises: ['0 < θ₀ ≤ 0.5 rad'],
    next: 'Check W1τ and the domain before mapping the horizon.', source: { pins, composition },
    ...(composition.kind === 'bound' ? {} : { blocker: composition.detail }),
  }, 'conditional');
  add({
    id: 'pendulum-lc', risk: 'scope', requires: ['ab-pendulum-linear', BRIDGE_SPRING_LC.id], imports: [], mathematics: [],
    claim: 'Approximation of the period after changing clocks', premises: ['Relative period norm only'],
    next: 'Retain the regime, time horizon and approximation status.', source: composition,
  }, 'conditional');

  // Resolve the reviewed statements through the manifest. Catalog numbers
  // label the resulting tasks but never select a physical interpretation.
  const components = [
    ['PhysJS.JohnsonNyquist.tendsto_classical', 'nyquist-limit',
      'Real R, ℏ, k_B, T with k_B T > 0 and ℏ ≠ 0. The wrong-sign control also requires R ≠ 0.',
      'R, ℏ, k_B, T positive. One-sided thermal voltage PSD per Hz, ω = 2πf.',
      'Derive the equilibrium fluctuation–dissipation spectrum and justify its measure.',
      'PhysJS.JohnsonNyquist.tendsto_exp_sub_one_div', 'PhysJS.JohnsonNyquist.tendsto_div_exp_sub_one',
      'PhysJS.JohnsonNyquist.wrong_dictionary_plus_one'],
    ['PhysJS.Sommerfeld.integral_eq', 'sommerfeld-integral',
      'Dimensionless integral over the whole real line, no transport hypothesis.',
      'Real dimensionless x on the full line. Electronic open-circuit heat conduction.',
      'Derive the degenerate elastic transport model linking the integral to the Lorenz ratio.'],
    ['PhysJS.Lindblad.preserve', 'channel-property',
      'Finite matrices and real γ, ℏ. Trace zero. Hermitian derivative for Hermitian H and ρ.',
      'Finite matrices, Hermitian H and ρ, ℏ > 0. Physical channel rates must be nonnegative.',
      'Derive bath coarse-graining and the rate law. Trace preservation alone leaves positivity open.'],
    ['PhysJS.EinsteinCartan.inversion', 'torsion-inversion',
      'Real components and κ ≠ 0. Assume Tᵢ = κ Sᵢ. Sum of squares in the stated components.',
      'Real components, Euclidean sum of squares, κ ≠ 0. Assume Tᵢ = κ Sᵢ.',
      'Derive the field relation with trace convention. Dimensions leave C in T = CκS free.'],
  ] as const;
  for (const [name, part, hypothesis, premise, blocker, ...lemmas] of components) {
    const matches = catalog.filter(row => row.formal?.statement.theorem === name);
    const source = matches[0];
    if (matches.length !== 1 || !source?.formal) throw new Error('Expected one catalog reference for ' + name);
    const { statement } = source.formal;
    const imports = ['lean.' + statement.file.replace(/\.lean$/, '')];
    const mathematics = [statement.theorem, ...lemmas];
    add({
      id: part, risk: 'scope', requires: [], claim: statement.covers, mathematics, imports, premises: [hypothesis],
      source: { pins, source }, next: 'Check only the stated ' + statement.kind + ' against its exact hypotheses.',
    });
    add({
      id: source.id, risk: 'identification', requires: [part], claim: source.equation ?? source.name, mathematics: [], imports: [],
      premises: [premise], blocker, next: blocker,
    }, 'open');
  }
  add({
    id: candidate.id, risk: 'identification', requires: [], claim: candidate.formulaLatex,
    premises: ['One unbiased bit initially independent of the bath, reversible isothermal reset bound on mean heat', 'T in K, ν in Hz, energies in J',
      'h,k_B > 0, T ≥ 0', 'Erasure energy equals one photon energy'],
    imports: ['lean.Landauer'], mathematics: ['PhysJS.Landauer.photon_frequency',
      'PhysJS.Landauer.photon_frequency_witness', 'PhysJS.Landauer.wrong_photon_identification'],
    source: {
      pins, target, proposal: candidate, equations: candidate.derivedFrom.sourceEquationIds.map(canonicalById),
      historicalReview: 'docs/research/proposed-equations-adjudication.md (PE-1, rejected as a coincidence)',
    },
    next: 'Check the conditional identity. PE-1 was rejected as a coincidence. T = 0 is only an algebraic endpoint.',
  }, 'conditional');
  add({
    id: 'single-photon-emission', risk: 'identification', requires: [candidate.id], claim: 'Physical identification of the two energies',
    mathematics: [], imports: [], premises: ['A common physical system and positive temperature'],
    blocker: 'No single-photon mechanism. The energy may be distributed over multiple modes.',
    next: 'Require a model, a measurement, literature review and explicit adjudication before promotion.',
  }, 'open');
  return {
    pins, catalog, proposals: { command: 'upt discover --derive --source=both', digest: sha256Hex(JSON.stringify(items)), items },
    queue: orderObligations(tasks, previouslyReviewed), composition,
    scope: 'docs/planning/Unproven-Bridges-Lean-Feasibility.md',
    audit: 'A ready obligation is available for checking. Verify an executed run with bun scripts/lean-index.ts --verify-run=<id>.',
  };
}
