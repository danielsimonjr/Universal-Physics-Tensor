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
  /** Scoped scientific interpretation, separate from declaration availability or catalog evidence. */
  readonly finding?: {
    readonly issue: number;
    readonly outcome: 'conditional' | 'refuted';
    readonly review: string;
    readonly limitation: string;
  };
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
    {
      name: 'PhysJS.JohnsonNyquist.tendsto_classical', part: 'nyquist-limit',
      hypothesis: 'Real R, ℏ, k_B, T with k_B T > 0 and ℏ ≠ 0. The wrong-sign control also requires R ≠ 0.',
      lemmas: ['PhysJS.JohnsonNyquist.tendsto_exp_sub_one_div', 'PhysJS.JohnsonNyquist.tendsto_div_exp_sub_one',
        'PhysJS.JohnsonNyquist.wrong_dictionary_plus_one'],
      issue: 930, review: 'docs/research/equilibrium-and-transport.md',
      claim: 'Gibbs transitions give thermal emission weights. An Ohmic continuum gives the one-sided 4k_BTR₀ limit per Hz.',
      premises: ['Gibbs pairs with common matrix elements, Z, ℏ, k_B, T, ω > 0', 'Causal Kubo response to −IΦ, V = dΦ/dt',
        'Inverse Fourier measure dω/(2π), ω = 2πf', 'For the DC limit, a continuum with R(ω) → R₀ as ω ↓ 0'],
      results: ['gibbs_balance', 'causal_transform', 'profile_limit', 'line_area', 'impedance_limit',
        'gibbs_emission', 'ohmic_limit', 'order_control'],
      limitation: 'Discrete lines alone do not establish a continuum or its DC resistance.',
      next: 'Check frequency order, detector response and the density per Hz before applying the limit.',
    },
    {
      name: 'PhysJS.Sommerfeld.integral_eq', part: 'sommerfeld-integral',
      hypothesis: 'Dimensionless integral over the whole real line, no transport hypothesis.',
      issue: 931, review: 'docs/research/equilibrium-and-transport.md',
      claim: 'The electronic open-circuit Lorenz ratio tends to π²(k_B/e)²/3 as T ↓ 0.',
      premises: ['Linearized elastic transport, fixed μ, k_B > 0, e ≠ 0', 'One bounded measurable nonnegative channel continuous and positive at μ',
        'Zero charge current for heat conduction'],
      results: ['occupation_derivative', 'relaxation_flux', 'window_unit', 'skew_zero', 'elastic_currents',
        'moment_limit', 'elastic_lorenz_limit', 'threshold_control'],
      limitation: 'A sharp threshold at μ can lower the ratio. Phonon heat and inelastic transport are outside the model.',
      next: 'Check channel regularity and retain the compensating electric field.',
    },
    {
      name: 'PhysJS.Lindblad.preserve', part: 'channel-property',
      hypothesis: 'Finite matrices and real γ, ℏ. Trace zero. Hermitian derivative for Hermitian H and ρ.',
      issue: 928, review: 'docs/research/bath-and-torsion.md',
      claim: 'As Δt ↓ 0, fresh collisions give jump rate γ = g² and opposite-phase coherence decays at 2γ.',
      premises: ['Finite system, unitary kick, fresh independent two-level ancillas in the first basis state, zero system Hamiltonian',
        'Δt = u², u > 0, rotation angle 2 arctan(gu/2)', 'For phase decay use a sign kick, bounded time and 2g²Δt ≤ 1'],
      results: ['rotation_isometry', 'discard_branches', 'reduced_map', 'reduced_trace', 'spectator_action',
        'spectator_positivity', 'repeated_phase', 'collision_generator', 'bounded_time_dephasing', 'identity_control', 'coupling_rate'],
      limitation: 'A general reservoir needs a separate reduction. Quadratic scaling in a control requires linear coupling.',
      next: 'Check the interaction clock, independence of successive ancillas and the selected phase sectors.',
    },
    {
      name: 'PhysJS.EinsteinCartan.inversion', part: 'torsion-inversion',
      hypothesis: 'Real components and κ ≠ 0. Assume Tᵢ = κ Sᵢ. Sum of squares in the stated components.',
      issue: 929, review: 'docs/research/bath-and-torsion.md',
      claim: 'Connection stationarity gives Q = κ(s + D(tr s)/2) with full torsion and trace-adjusted spin.',
      premises: ['Four-dimensional (+−−−) orthonormal frame, fixed metric and metric-compatible connection',
        'R/(2κ), κ ≠ 0, localized variations with vanishing boundary term', 'Matter spin normalized by the paired skew variation'],
      results: ['trace_of_torsion', 'curvature_bulk', 'bulk_expansion', 'angular_skew', 'angular_response',
        'curvature_variation', 'connection_stationarity', 'torsion_from_action', 'weighted_inversion', 'trace_control'],
      limitation: 'This connection equation leaves metric evolution and the Newtonian limit separate.',
      next: 'Check the trace convention and divide both torsion and adjusted spin by c for the catalog units.',
    },
  ] as const;
  for (const model of components) {
    const { name, part, hypothesis, issue, review, limitation } = model;
    const lemmas = 'lemmas' in model ? model.lemmas : [];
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
      id: source.id, risk: 'identification', requires: [part], claim: model.claim, imports,
      mathematics: model.results.map(result => name.slice(0, name.lastIndexOf('.') + 1) + result),
      premises: model.premises, finding: { issue, outcome: 'conditional', review, limitation }, next: model.next,
    }, 'conditional');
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
    id: 'single-photon-emission', risk: 'identification', requires: [candidate.id],
    claim: 'Reset heat alone requires emission of exactly one photon.',
    imports: ['lean.Landauer'],
    mathematics: ['PhysJS.Landauer.compression_heat', 'PhysJS.Landauer.contact_excludes_emission',
      'PhysJS.Landauer.single_mode_count', 'PhysJS.Landauer.photon_count_counterexample', 'PhysJS.Landauer.count_second_moment'],
    premises: ['One unbiased bit, h, k_B, T > 0', 'Ideal isothermal compression in contact with a thermostat',
      'For the radiation counterexamples use excitation energies Nhν with positive ordinary frequency ν'],
    finding: { issue: 932, outcome: 'refuted', review: 'docs/research/erasure-radiation.md',
      limitation: 'Device-specific emission needs a separate model and measurements.' },
    next: 'Compare contact heat, two photons at half frequency and a vacuum/pair mixture. The frequency identity remains conditional.',
  });
  return {
    pins, catalog, proposals: { command: 'upt discover --derive --source=both', digest: sha256Hex(JSON.stringify(items)), items },
    queue: orderObligations(tasks, previouslyReviewed), composition,
    scope: 'docs/planning/Unproven-Bridges-Lean-Feasibility.md',
    audit: 'A ready obligation is available for checking. Verify an executed run with bun scripts/lean-index.ts --verify-run=<id>.',
  };
}
