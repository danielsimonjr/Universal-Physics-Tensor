/**
 * Bridge-analysis — structural triage signals over the composition graph.
 *
 * INTERNAL (deliberately NOT on the public surface — not re-exported from
 * src/index.ts). A meta/analysis layer, like the catalog adjudicator, that
 * combines the dimensional engine with the graph to PRIORITIZE which
 * speculative bridges are closest to being DECIDABLE against established
 * physics — most anchored to the established core and most checkable.
 *
 * ⚠ This is a TRIAGE ranking (review/confrontation priority), NOT a
 * credibility ranking. The dimensional signals are orthogonal to whether a
 * bridge is true (see docs/research/Bridge-Equation-Dimensional-Audit.md:
 * the established Mercury perihelion is "unclosable"; the highly-speculative
 * Hawking-via-r_s derives cleanly). Do not prune, rank, or score the
 * catalog's credibility with this.
 *
 * Three engine signals + one catalog signal:
 *   - grounding   — does the equation re-derive as a recognized monomial
 *                   with a CLEAN dimensionless constant (ln2, 1/4π, √2π)?
 *   - complexity  — free dimensionless parameters (lower = more tractable).
 *   - anchoring   — graph distance to the established-confidence core.
 *   - status / data-confrontation — joined from the catalog (NOT engine).
 *
 * @module composition/bridge-analysis
 */

import { constantRecord } from '../dimensional/symbolic-constants.js';
import { canonicalById } from '../canonical/registry.js';
import { constantRatio, fixedPoint } from '../canonical/fixed-points.js';
import { formatRational, rationalize } from './rational-exponent.js';
import { buckinghamPi, dimensionallyDetermines } from '../dimensional/buckingham.js';
import type { ExprNode } from '../dimensional/ast-types.js';
import { ALL_SCALAR_ARMS, scalarChildren } from '../dimensional/ast-leaves.js';
import type { Dimension } from '../dimensional/types.js';
import { DIMENSIONLESS } from '../dimensional/types.js';
import { equals, format } from '../dimensional/algebra.js';
import type { BridgeEdge } from './edge.js';
import { formulaShape } from './formula-shape.js';
import { BRIDGE_EQUATIONS } from '../bridges/index.js';
import { enumerateCompositions } from './enumerate.js';
import { DATA_CONFRONTED_IDS } from '../bridges/confrontation-coverage.js';
import type { Relation } from '@danielsimonjr/memoryjs/types';
import { memoryGraph } from '../core/memory-graph.js';
import { clusterBySharedKeys, quantityCanonicalizer } from './quantity-clusters.js';
import { scopedRelationPairs } from './scoped-relations.js';

/** A fundamental constant the derivation search may add (with SI value). */
interface NamedConstant {
  readonly name: string;
  readonly dim: Dimension;
  readonly si: number;
}

/** ℏ, c, G, k_B, e — the constants the audit/triage may invoke, from the registry. */
// The constants a canonical or catalog relation bakes: a closure is searched over every subset.
// `epsilon_0` and `m_e` joined on 2026-10-09, when the canonical entries that spelled them as
// governing inputs (`vacuum-permittivity`, `electron-mass`) started baking them like every other
// constant; without them CE-plasma-frequency read as a reconstruction mismatch.
const FUNDAMENTAL_CONSTANTS: readonly NamedConstant[] = ['ℏ', 'c', 'G', 'k_B', 'e', 'epsilon_0', 'm_e'].map((name) => {
  const record = constantRecord(name)!;
  return { name, dim: record.dim, si: record.value };
});

function subsetsBySize<T>(arr: readonly T[]): T[][] {
  let out: T[][] = [[]];
  for (const x of arr) {
    const n = out.length;
    for (let i = 0; i < n; i++) out.push([...out[i], x]);
  }
  return out.sort((a, b) => a.length - b.length);
}

/**
 * All 2⁵ = 32 size-ordered subsets of `FUNDAMENTAL_CONSTANTS`, computed once.
 * `dimensionalFreedom` and `attemptDerivation` iterate these on every bridge,
 * and the set is invariant — consumers only read each subset (spread into a
 * `gov` list), never mutate it.
 */
const FUNDAMENTAL_CONSTANT_SUBSETS: readonly NamedConstant[][] =
  subsetsBySize(FUNDAMENTAL_CONSTANTS);

/**
 * Get `m[k]`, inserting `make()` first when absent — replaces the
 * `if (!m.has(k)) m.set(k, …); m.get(k)!` two-step (and its `!` assertion) with
 * one call that returns a non-null value.
 */
function mapGetOrInsert<K, V>(m: Map<K, V>, k: K, make: () => V): V {
  let v = m.get(k);
  if (v === undefined) {
    v = make();
    m.set(k, v);
  }
  return v;
}

type DV = { name: string; dim: Dimension };
const asVars = (e: BridgeEdge): { target: DV; sources: DV[] } => {
  const factors = e.formulaFactors ?? {};
  return {
    target: { name: e.target.name, dim: e.target.dim },
    // A dimensionless count is not a Buckingham governor. Folding it in
    // makes the monomial non-unique and the audit leaves DERIVED.
    sources: e.sources
      .filter((s) => factors[s.name] === undefined)
      .map((s) => ({ name: s.name, dim: s.dim })),
  };
};

const rankOf = (vars: DV[]): number => (vars.length ? buckinghamPi(vars).rank : 0);
const inSpan = (t: DV, gov: DV[]): boolean =>
  gov.length === 0 ? buckinghamPi([t]).rank === 0 : rankOf([t, ...gov]) === rankOf(gov);

/**
 * Free dimensionless parameters: minimal constant subset that puts the
 * target in span, then the leftover π-group count − 1. 0 = a single
 * dimensionless statement (monomial or decoy); k = monomial × F(k ratios).
 */
export function dimensionalFreedom(e: BridgeEdge): number {
  const { target, sources } = asVars(e);
  for (const S of FUNDAMENTAL_CONSTANT_SUBSETS) {
    const gov = [...sources, ...S];
    if (inSpan(target, gov)) return buckinghamPi([target, ...gov]).piGroupCount - 1;
  }
  return Infinity;
}

/**
 * Deterministic, domain-valid input sets with per-source variation.
 *
 * Each magnitude set is tried with every source positive first, then with
 * each single source negated: a domain that holds only for a negative input
 * (a signed charge, a potential below zero) once got positives only and was
 * reported `no-samples` (9.0.0 audit §4 Low). The first sign pattern the
 * domain admits is kept for that magnitude set, so a domain that admits the
 * positives is sampled exactly as before.
 */
function makeInputs(e: BridgeEdge): Array<Record<string, number>> {
  if (e.sources.length === 0) return [{}];
  const sets: Array<Record<string, number>> = [];
  const inDomain = (inp: Record<string, number>): boolean => {
    try {
      return e.domain.predicate(inp);
    } catch {
      return false;
    }
  };
  const finite = (inp: Record<string, number>): boolean => {
    try {
      return Number.isFinite(e.evaluate(inp));
    } catch {
      return false;
    }
  };
  for (let j = 0; j < 3; j++) {
    // Source i takes (1.6 + i)^(1 + 0.27 j): this audit's own scheme, stated here.
    const magnitudes = fixedPoint(
      e.sources.map((s) => s.name),
      1 + 0.27 * j,
      { base: 1.6, step: 1 },
    );
    // A negated source is tried only when the DOMAIN refuses the positive point (a carrier
    // charge that must be negative). A positive point the domain admits but the evaluator
    // cannot finish (an exponential that overflows, be-82) is a degenerate sample and not a
    // reason to look for a sign at which the function happens to be flat: a monomial fitted
    // on a saturated regime is not a derivation.
    if (inDomain(magnitudes)) {
      if (finite(magnitudes)) sets.push(magnitudes);
      continue;
    }
    const negated = e.sources
      .map((s) => ({ ...magnitudes, [s.name]: -magnitudes[s.name]! }))
      .find((inp) => inDomain(inp) && finite(inp));
    if (negated !== undefined) sets.push(negated);
  }
  return sets;
}

/** The denominator cap of a clean rational: the Buckingham enumerator's. */
const CLEAN_MAX_DENOMINATOR = 720;
/** The relative tolerance of a clean hit: the one the derivation fit uses. */
const CLEAN_TOLERANCE = 1e-9;
/** The (a, b) pairs of π^a · ln2^b, the simplest first. */
const CLEAN_EXPONENT_PAIRS: readonly (readonly [number, number])[] = (() => {
  const pairs: [number, number][] = [];
  for (let a = -2; a <= 2; a++) for (let b = -1; b <= 1; b++) pairs.push([a, b]);
  pairs.sort((x, y) => Math.abs(x[0]) + Math.abs(x[1]) - (Math.abs(y[0]) + Math.abs(y[1])) || Math.abs(x[0]) - Math.abs(y[0]));
  return pairs;
})();

/** `π`, `π²`, `ln 2`, `(ln 2)²`, as a product string. */
function symbolicFactor(a: number, b: number): string {
  const parts: string[] = [];
  if (a === 1) parts.push('π');
  else if (a === 2) parts.push('π²');
  if (b === 1) parts.push('ln 2');
  else if (b === 2) parts.push('(ln 2)²');
  return parts.join(' ');
}

/** `r = p / (π^a · ln2^b)`, with `p = n/d`, as the exact form string. */
function renderCleanForm(n: bigint, d: bigint, a: number, b: number, root: boolean): string {
  // Negative exponents put the symbol in the numerator.
  const numSym = symbolicFactor(a < 0 ? -a : 0, b < 0 ? -b : 0);
  const denSym = symbolicFactor(a > 0 ? a : 0, b > 0 ? b : 0);
  const numParts = [...(n === 1n && numSym !== '' ? [] : [n.toString()]), ...(numSym === '' ? [] : [numSym])];
  const denParts = [...(d === 1n ? [] : [d.toString()]), ...(denSym === '' ? [] : [denSym])];
  // `2π` stays joined; a number before `ln 2` is spaced (`2 ln 2`), as `π ln 2` is.
  const join = (parts: readonly string[]): string =>
    parts.reduce((acc, part) => (acc === '' ? part : part.startsWith('ln') || part.startsWith('(ln') ? `${acc} ${part}` : acc + part), '');
  const numerator = join(numParts);
  if (denParts.length === 0) return root ? (numerator === 'π' ? '√π' : /^[0-9]+$/.test(numerator) && numParts.length === 1 ? `√${numerator}` : `√(${numerator})`) : numerator;
  const denominator = denParts.length === 1 ? denParts[0]! : `(${join(denParts)})`;
  const form = `${numerator}/${denominator}`;
  return root ? `√(${form})` : form;
}

/**
 * The exact form of a clean dimensionless prefactor, or `undefined` when
 * the number is not one. A prefactor `r` is clean when `r = p / (π^a · ln2^b)`
 * for `a ∈ −2..2`, `b ∈ −1..1` and a rational `p` with denominator at most
 * 720, and numerator at most 720, that reproduces it to the relative 1e-9 the
 * derivation fit uses; or
 * when `r²` is, which names `√π`, `√(2π)` and their kin. The simplest
 * `(a, b)` that fits is the one reported, so `2` is `2` and not `2π/π`.
 * The rule replaces a list of seventeen constants matched at 1e-3; `9/8`
 * (be-80) and `π/ln 2` (be-84) were not on it, and `π²/60`, the
 * Stefan–Boltzmann closed form, is a hit under this rule.
 *
 * @internal
 */
export function cleanPrefactorForm(p: number): string | undefined {
  if (!Number.isFinite(p) || p === 0) return undefined;
  const sign = p < 0 ? '-' : '';
  const r = Math.abs(p);
  for (const root of [false, true]) {
    const value = root ? r * r : r;
    for (const [a, b] of CLEAN_EXPONENT_PAIRS) {
      const scaled = value * Math.pow(Math.PI, a) * Math.pow(Math.LN2, b);
      const q = rationalize(scaled, { maxDenominator: CLEAN_MAX_DENOMINATOR, tolerance: CLEAN_TOLERANCE });
      // The cap bounds the numerator too. With it free, every integer-valued double
      // (a G-closure of 3.6e21) is a rational over 1, and 21791/563 reproduced the
      // BCS ratio 1.7639 to 1e-9 by chance: a small rational has a small numerator.
      if (q !== undefined && (q.numerator < 0n ? -q.numerator : q.numerator) <= BigInt(CLEAN_MAX_DENOMINATOR)) {
        return sign + renderCleanForm(q.numerator, q.denominator, a, b, root);
      }
    }
  }
  return undefined;
}

const isCleanPrefactor = (p: number): boolean => cleanPrefactorForm(p) !== undefined;

/**
 * A canonical closure more than ten times away from 1 is not a recovered
 * prefactor. Wien (≈1.265, 2π over the root of a transcendental equation)
 * stays inside that window and keeps the empirical/tuned mark;
 * Stefan–Boltzmann's π²/60 is a clean form under `cleanPrefactorForm`. A
 * G-closure of an atomic law (10^21–10^25) does not pass. A recognized
 * constant (2π, ln 2, 4π, 1/(6π), …) stays even when it sits outside the
 * window. The search includes ε₀, so the
 * field energy density derives on {ε₀} with its sourced ½; the {ℏ, c, e}
 * stand-in it once closed on, μ0 rewritten through α, no longer arises, and
 * the guard that rejected it is gone (it changed no row of either graph).
 */
function recoveredCanonicalPrefactor(id: string, prefactor: number): boolean {
  if (!id.startsWith('CE-') || isCleanPrefactor(prefactor)) return true;
  const mag = Math.abs(prefactor);
  if (!(mag > 0) || !Number.isFinite(mag)) return false;
  return Math.abs(Math.log10(mag)) <= 1;
}

/**
 * The outcome of trying to derive a bridge dimensionally + verify it.
 * `not-a-monomial` means the encoded formula adds dimensionful terms, so a
 * monomial reconstruction does not apply. It is not a failed reconstruction.
 */
type DerivationStatus =
  | 'derived'
  | 'decoy'
  | 'open'
  | 'not-unique'
  | 'no-samples'
  | 'not-a-monomial'
  | 'coefficient-unset';
interface DerivationResult {
  readonly status: DerivationStatus;
  readonly subset?: readonly string[];
  readonly monomial?: Readonly<Record<string, number>>;
  readonly prefactor?: number;
  /** True when derived AND the prefactor is a recognizable constant. */
  readonly cleanPrefactor?: boolean;
  /** The exact form of a clean prefactor (`9/8`, `π/ln 2`); absent when it is not clean. */
  readonly prefactorForm?: string;
}

/** A nonlinear function of a source cannot be a constant prefactor. */
function hasInputTranscendental(expr: ExprNode, inputs: ReadonlySet<string>): boolean {
  const readsInput = (node: ExprNode): boolean =>
    node.kind === 'symbol' ? inputs.has(node.name) : scalarChildren(node, ALL_SCALAR_ARMS).some(readsInput);
  return expr.kind === 'transcendental' && readsInput(expr.arg) ||
    scalarChildren(expr, ALL_SCALAR_ARMS).some((child) => hasInputTranscendental(child, inputs));
}

/**
 * Attempt to derive a bridge: the first constant-subset that dimensionally
 * closes the target AND reproduces the evaluator up to a constant ratio.
 */
export function attemptDerivation(e: BridgeEdge): DerivationResult {
  // A sum of dimensionful terms is not a proportionality. The constant search
  // below would report a decoy, or a derived constant, for a monomial the
  // formula is not. Proof status is separate and is not read here.
  const canonical = e.beId === null ? canonicalById(e.id) : undefined;
  const symbolic = canonical?.scalarAst ?? e.symbolic;
  if (symbolic !== undefined &&
      (formulaShape(symbolic) === 'dimensional-sum' ||
        (canonical !== undefined && symbolic.kind === 'transcendental'))) {
    return { status: 'not-a-monomial' };
  }
  // A missing coefficient is not the constant 1. The evaluator returns
  // no number, so a ratio against that number is not a recovered prefactor.
  if (e.coefficientUnset === true) return { status: 'coefficient-unset' };
  const { target, sources } = asVars(e);
  if (canonical !== undefined) {
    const fixedFactors = e.formulaFactors ?? {};
    const declared = canonical.dimensional.governing.filter((source) => fixedFactors[source.name] === undefined);
    const determination = dimensionallyDetermines(target, declared);
    if (!determination.determined && !determination.outsideGoverningSpan) return { status: 'not-unique' };
  }
  // Search the standard basis first. A canonical formula may also bake a
  // registered constant outside that basis, such as vacuum permeability.
  const declaredConstants = canonical?.dimensional.governing.flatMap((source) => {
    const record = constantRecord(source.name);
    return record !== undefined && equals(record.dim, source.dim) && !e.sources.some((s) => s.name === source.name)
      ? [{ name: source.name, dim: record.dim, si: record.value }] : [];
  }) ?? [];
  const inputs = makeInputs(e);
  const need = e.sources.length === 0 ? 1 : 2;
  let anyClosure = false;
  for (const S of [...FUNDAMENTAL_CONSTANT_SUBSETS, declaredConstants]) {
    const r = dimensionallyDetermines(target, [...sources, ...S]);
    if (!r.determined) continue;
    anyClosure = true;
    if (inputs.length < need) continue;
    const ratios = inputs.map((i) => {
      let cand = 1;
      const factors = e.formulaFactors ?? {};
      for (const s of e.sources) {
        if (factors[s.name] !== undefined) continue;
        cand *= Math.pow(i[s.name], r.monomial![s.name] ?? 0);
      }
      for (const k of S) cand *= Math.pow(k.si, r.monomial![k.name] ?? 0);
      for (const [name, exp] of Object.entries(factors)) cand *= Math.pow(i[name]!, exp);
      return e.evaluate(i) / cand;
    });
    // The coefficient of variation under 1e-9: this audit's own statistic and tolerance.
    const decided = constantRatio(ratios, 1e-9, { statistic: 'cv' });
    if (decided.constant && recoveredCanonicalPrefactor(e.id, decided.value)) {
      // An asymptotic power law can fit all sampled points without reproducing the encoded relation.
      if (symbolic !== undefined && hasInputTranscendental(symbolic, new Set(e.sources.map((source) => source.name)))) {
        return { status: 'not-a-monomial' };
      }
      const form = cleanPrefactorForm(decided.value);
      return {
        status: 'derived',
        subset: S.map((x) => x.name),
        monomial: r.monomial,
        prefactor: decided.value,
        cleanPrefactor: form !== undefined,
        ...(form === undefined ? {} : { prefactorForm: form }),
      };
    }
  }
  if (inputs.length < need) return { status: 'no-samples' };
  return { status: anyClosure ? 'decoy' : 'open' };
}

/**
 * Graph distance from a bridge's quantities to the established-confidence
 * core (BFS over quantity co-occurrence). 0 = shares a quantity with an
 * established edge; Infinity = structurally isolated from it. Read by
 * `bridgePriority` only; it was exported with no caller outside this file.
 */
function anchoringDistances(edges: readonly BridgeEdge[]): Map<string, number> {
  // Give a synthetic source one hop to every established quantity. Prefixing
  // all raw names keeps even the empty name distinct from the source.
  const source = '';
  const names = new Set([source]);
  const core = new Set<string>();
  const relations: Relation[] = [];
  for (const edge of edges) {
    const members = [...new Set([...edge.sources, edge.target].map(q => 'q:' + q.name))];
    for (const [i, from] of members.entries()) {
      names.add(from);
      if (edge.confidence === 'established') core.add(from);
      for (let j = i + 1; j < members.length; j++) {
        relations.push({ from, to: members[j], relationType: edge.id });
      }
    }
  }
  for (const to of core) relations.push({ from: source, to, relationType: 'anchor' });
  const { depths } = memoryGraph([...names], relations).bfs(source, { direction: 'both' });
  const distances = new Map<string, number>();
  for (const [name, hops] of depths) if (name !== source) distances.set(name.slice(2), hops - 1);
  return distances;
}

/** How grounded the equation is, as a structural signal. */
type Grounding = 'grounded' | 'empirical' | 'decoy' | 'open';
/** Review-priority tier (1 = highest structural decidability). */
type Tier = 1 | 2 | 3;

/** One bridge's triage profile. */
interface BridgePriorityEntry {
  readonly id: string;
  readonly beId: number | null;
  readonly status: string;
  /** `grounded` (recognized monomial+clean constant) → `open` (multi-param). */
  readonly grounding: Grounding;
  /** Free dimensionless parameters (lower = more tractable). */
  readonly complexity: number;
  /** Graph distance to the established core (Infinity = isolated). */
  readonly anchoring: number;
  /** A committed data confrontation exists (catalog signal, NOT engine). */
  readonly hasDataConfrontation: boolean;
  readonly tier: Tier;
}

function grounding(e: BridgeEdge): Grounding {
  const d = attemptDerivation(e);
  if (d.status === 'derived') return d.cleanPrefactor ? 'grounded' : 'empirical';
  if (d.status === 'decoy') return 'decoy';
  // A dimensional sum has no recognized monomial. It is not a decoy.
  return 'open';
}

const GROUND_RANK: Record<Grounding, number> = {
  grounded: 0,
  empirical: 1,
  decoy: 2,
  open: 3,
};

/**
 * Triage the non-established bridges by structural decidability against the
 * established core. Returns profiles sorted best-first (Tier, then anchoring,
 * grounding, complexity). NOT a credibility ranking — see module docstring.
 */
export function bridgePriority(
  edges: readonly BridgeEdge[],
): BridgePriorityEntry[] {
  const statusOf = new Map<number, string>(
    BRIDGE_EQUATIONS.map((b) => [b.id, b.status]),
  );
  const distances = anchoringDistances(edges);
  const entries: BridgePriorityEntry[] = [];
  for (const e of edges) {
    if (e.confidence === 'established') continue; // already in the core
    const g = grounding(e);
    const complexity = dimensionalFreedom(e);
    const anchoring = Math.min(...[...e.sources, e.target].map(q => distances.get(q.name) ?? Infinity));
    const anchored = Number.isFinite(anchoring);
    const tier: Tier =
      anchored && (g === 'grounded' || complexity <= 1)
        ? 1
        : anchored || g === 'grounded'
          ? 2
          : 3;
    entries.push({
      id: e.id,
      beId: e.beId,
      status: e.beId == null ? 'law' : (statusOf.get(e.beId) ?? 'unknown'),
      grounding: g,
      complexity,
      anchoring,
      hasDataConfrontation: e.beId != null && DATA_CONFRONTED_IDS.has(e.beId),
      tier,
    });
  }
  entries.sort(
    (a, b) =>
      a.tier - b.tier ||
      a.anchoring - b.anchoring ||
      GROUND_RANK[a.grounding] - GROUND_RANK[b.grounding] ||
      a.complexity - b.complexity ||
      a.id.localeCompare(b.id),
  );
  return entries;
}

// ---------------------------------------------------------------------------
// Catalog linkage map — how the equations connect via shared quantities.
// ---------------------------------------------------------------------------

// The quantity-name canonicalizer (`QUANTITY_IDENTIFICATIONS`) and the component partition are
// `quantity-clusters.ts`, the one owner shared with the visual map and the discovery funnel.
// NOTE: `anchoringDistances` deliberately does NOT canonicalize — it links on raw names (its
// distance-0/∞ contract is pinned).

/** An edge's distinct (canonical) quantity names — sources ∪ target. */
function quantitiesOf(e: BridgeEdge, canon: (n: string) => string): string[] {
  return [...new Set([...e.sources.map((s) => canon(s.name)), canon(e.target.name)])];
}

/** One connected cluster of equations linked by shared quantities. */
interface LinkageCluster {
  /** Edge ids in this cluster. */
  readonly edges: readonly string[];
  readonly size: number;
  /** Contains an established-confidence edge (anchored to known physics). */
  readonly anchored: boolean;
  /** Catalog-status histogram across the cluster's edges. */
  readonly statusMix: Readonly<Record<string, number>>;
  /** Quantities that appear in ≥2 of the cluster's edges (the link hubs). */
  readonly hubs: readonly string[];
}

/** The catalog's linkage structure. */
interface LinkageMap {
  /** Clusters, largest first. */
  readonly clusters: readonly LinkageCluster[];
  readonly componentCount: number;
  /** Single-edge cluster ids (structurally isolated). */
  readonly isolated: readonly string[];
  /** Number of valid pairwise compositions over the edge set (directed links). */
  readonly compositions: number;
}

/** The cluster structure WITHOUT the composition count — the cheap core every
 *  linkage consumer except `upt map`'s headline needs. */
type ClusterMap = Omit<LinkageMap, 'compositions'>;

/**
 * The cluster structure of the catalog graph: connected components whose nodes
 * are edges and whose links are shared quantities (honoring
 * `QUANTITY_IDENTIFICATIONS`). Reveals a dominant anchored core hubbed on a few
 * quantities, plus thematic clusters and a long isolated tail. A descriptive
 * structural map, NOT a credibility signal (see bridgePriority's caveat).
 *
 * This is the cheap core: it does NOT run the O(E²) pairwise-composition count.
 * The candidate/connector proposers (which never read `.compositions`) call
 * this directly; `linkageMap` adds the count for `upt map`'s headline.
 */
function clusterMap(edges: readonly BridgeEdge[]): ClusterMap {
  const statusOf = new Map<number, string>(
    BRIDGE_EQUATIONS.map((b) => [b.id, b.status]),
  );
  const canon = quantityCanonicalizer();

  // Edges sharing a (canonical) quantity are one cluster: the shared partition, already in
  // the order this map always had (largest first, then by first edge id; input order inside).
  const clusters: LinkageCluster[] = clusterBySharedKeys(
    edges,
    (e) => quantitiesOf(e, canon),
    (e) => e.id,
  ).map((es) => {
    const statusMix: Record<string, number> = {};
    const qcount: Record<string, number> = {};
    for (const e of es) {
      const s = e.beId == null ? 'law' : (statusOf.get(e.beId) ?? 'unknown');
      statusMix[s] = (statusMix[s] ?? 0) + 1;
      for (const q of quantitiesOf(e, canon)) qcount[q] = (qcount[q] ?? 0) + 1;
    }
    return {
      edges: es.map((e) => e.id),
      size: es.length,
      anchored: es.some((e) => e.confidence === 'established'),
      statusMix,
      hubs: Object.entries(qcount).filter(([, c]) => c >= 2).map(([q]) => q).sort(),
    };
  });

  return {
    clusters,
    componentCount: clusters.length,
    isolated: clusters.filter((c) => c.size === 1).flatMap((c) => c.edges).sort(),
  };
}

/**
 * The full linkage map: the {@link clusterMap} structure plus the (O(E²))
 * pairwise-composition count. Only `upt map`'s headline needs the count, so
 * everything else calls `clusterMap` directly. Internal — not on the public
 * surface (mirrors the rest of bridge-analysis).
 */
export function linkageMap(edges: readonly BridgeEdge[]): LinkageMap {
  return {
    ...clusterMap(edges),
    compositions: enumerateCompositions(edges).all.length,
  };
}

// ---------------------------------------------------------------------------
// Link-candidate proposals — cross-cluster same-dimension quantity pairs.
// ---------------------------------------------------------------------------

/**
 * A candidate identification surfaced by the linkage map: two quantities in
 * DIFFERENT clusters with the SAME (non-dimensionless) dimension — a
 * potential "missing link" of the kind the Hawking-temperature ≡
 * temperature identification was.
 */
export interface LinkCandidate {
  /** Quantity in cluster A. */
  readonly a: string;
  /** Quantity in cluster B (a ≠ b; different clusters). */
  readonly b: string;
  /** Shared SI dimension (formatted). */
  readonly dim: string;
  /** One side is in the anchored (known-physics) cluster. */
  readonly touchesCore: boolean;
  /** The names share a word token (same physical KIND, e.g. both `*-mass`). */
  readonly sameKind: boolean;
  /** The shared token, when `sameKind`. */
  readonly sharedToken: string | null;
}

function sharedNameToken(a: string, b: string): string | null {
  const tb = new Set(b.split('-'));
  for (const t of a.split('-')) if (tb.has(t)) return t;
  return null;
}

/**
 * Propose candidate cross-cluster identifications from the linkage map:
 * every pair of quantities in different clusters that share a
 * non-dimensionless dimension. Pairs with a source-derived scoped relation
 * are accounted for separately. ⚠ This is a coincidence-heavy REVIEW SURFACE
 * (same dimension is a weak signal — see the dimensional audit's decoy
 * finding), NOT a list of discovered bridges. Ranked: core-touching first,
 * then same-kind. The output's only path is human adjudication
 * (Part-VI §XXVII-B).
 *
 * Internal — not on the public surface.
 */
export function proposeLinkCandidates(edges: readonly BridgeEdge[]): LinkCandidate[] {
  const m = clusterMap(edges); // clusters only — skips the O(E²) composition count
  const canon = quantityCanonicalizer();
  const scopedPairs = scopedRelationPairs(edges);
  const edgeCluster = new Map<string, number>();
  m.clusters.forEach((c, ci) => c.edges.forEach((id) => edgeCluster.set(id, ci)));

  const qCluster = new Map<string, number>();
  const qDim = new Map<string, Dimension>();
  const qAnchored = new Map<string, boolean>();
  for (const e of edges) {
    const ci = edgeCluster.get(e.id)!;
    const anchored = m.clusters[ci].anchored;
    for (const s of [...e.sources, e.target]) {
      const n = canon(s.name);
      qCluster.set(n, ci);
      qDim.set(n, s.dim);
      if (anchored) qAnchored.set(n, true);
    }
  }

  const names = [...qDim.keys()];
  const out: LinkCandidate[] = [];
  for (let i = 0; i < names.length; i++) {
    for (let j = i + 1; j < names.length; j++) {
      const a = names[i];
      const b = names[j];
      if (qCluster.get(a) === qCluster.get(b)) continue; // already linked
      const da = qDim.get(a)!;
      if (equals(da, DIMENSIONLESS)) continue; // dimensionless = too generic
      if (!equals(da, qDim.get(b)!)) continue;
      if (scopedPairs.some((pair) => (pair.a === a && pair.b === b) || (pair.a === b && pair.b === a))) continue;
      const token = sharedNameToken(a, b);
      out.push({
        a,
        b,
        dim: format(da),
        touchesCore: !!(qAnchored.get(a) || qAnchored.get(b)),
        sameKind: token !== null,
        sharedToken: token,
      });
    }
  }
  out.sort(
    (x, y) =>
      Number(y.touchesCore) - Number(x.touchesCore) ||
      Number(y.sameKind) - Number(x.sameKind) ||
      x.a.localeCompare(y.a) ||
      x.b.localeCompare(y.b),
  );
  return out;
}

// ---------------------------------------------------------------------------
// Orphan connectors — candidate identifications that pull an ISOLATED bridge
// into the anchored core.
// ---------------------------------------------------------------------------

/**
 * A candidate identification with ONE endpoint on an isolated bridge (a
 * cluster of one edge, or of relations of one catalog row) and the OTHER on
 * an anchored-cluster bridge — accepting it would connect orphaned physics to
 * the established core.
 */
interface OrphanConnector {
  /** The isolated bridge's edge id (the orphan). */
  readonly orphanEdge: string;
  /** The orphan-side quantity. */
  readonly orphanQuantity: string;
  /** The core-side quantity it shares a dimension with. */
  readonly coreQuantity: string;
  /** An anchored-cluster edge touching `coreQuantity`. */
  readonly coreEdge: string;
  /** Shared SI dimension (formatted). */
  readonly dim: string;
  /** The two names share a word token. A token is not a verdict. */
  readonly sameKind: boolean;
  /** The shared token, when `sameKind`. */
  readonly sharedToken: string | null;
}

/** Orphan-connector report. */
interface OrphanConnectorReport {
  /** Connectors, same-kind first then by orphan id. */
  readonly connectors: readonly OrphanConnector[];
  /** Of those, how many share a name token. A token is not a verdict. */
  readonly sameKindCount: number;
  /** Isolated bridges with ≥1 same-kind connector to the core, sorted. */
  readonly connectedOrphans: readonly string[];
  /** Isolated bridges with NO connector at all (truly unconnected), sorted. */
  readonly unconnectedOrphans: readonly string[];
}

/**
 * Of the catalog's isolated bridges, which could connect to the anchored core
 * via a same-dimension quantity identification? This intersects
 * `proposeLinkCandidates` with the linkage map's isolated/anchored partition:
 * a connector is a cross-cluster candidate whose one side sits on an isolated
 * bridge and whose other side touches an anchored cluster. "Isolated" is
 * counted by catalog row HERE ONLY: a cluster whose edges are all relations
 * of one row (`be-26`, `be-26-wkb`) links no second row, so its edges are
 * orphans. `ClusterMap.isolated` and the census `linkage.isolated` keep the
 * structural single-edge meaning. The same-kind
 * subset (shared name token) is the least-implausible set worth a physicist's
 * review — the structural frontier of the catalog (the 20 orphaned bridges).
 *
 * ⚠ Same dimension is a WEAK prior (the dimensional audit's decoy finding):
 * most connectors are coincidences (a Förster radius is not a Schwarzschild
 * radius). A REVIEW SURFACE only — Part-VI §XXVII-B. Internal.
 */
export function proposeOrphanConnectors(
  edges: readonly BridgeEdge[],
): OrphanConnectorReport {
  const m = clusterMap(edges); // clusters/isolated only — skips the composition count
  // An isolated bridge is counted by catalog row, not by edge: a cluster whose edges are all
  // relations of ONE row (be-26 and be-26-wkb) links no second bridge, so it stays an orphan.
  const beIdOf = new Map(edges.map((e) => [e.id, e.beId]));
  const isolated = new Set(
    m.clusters
      .filter((c) => {
        const rows = new Set(c.edges.map((id) => beIdOf.get(id)));
        return c.size === 1 || (rows.size === 1 && !rows.has(null));
      })
      .flatMap((c) => c.edges),
  );
  const edgeAnchored = new Map<string, boolean>();
  m.clusters.forEach((c) => c.edges.forEach((id) => edgeAnchored.set(id, c.anchored)));

  // quantity (raw name) → the edges touching it. Isolated bridges carry no
  // registered identifications, so raw names suffice for the orphan side.
  const qToEdges = new Map<string, string[]>();
  for (const e of edges) {
    for (const q of [...e.sources, e.target]) {
      mapGetOrInsert(qToEdges, q.name, () => []).push(e.id);
    }
  }
  const orphanEdgeOf = (q: string): string | undefined =>
    (qToEdges.get(q) ?? []).find((id) => isolated.has(id));
  // The core is an anchored cluster of more than one edge. An established
  // bridge that is itself isolated is an orphan, not the core, so a pair of
  // orphans is not a connector.
  const anchoredEdgeOf = (q: string): string | undefined =>
    (qToEdges.get(q) ?? []).find((id) => edgeAnchored.get(id) === true && !isolated.has(id));

  const connectors: OrphanConnector[] = [];
  for (const c of proposeLinkCandidates(edges)) {
    const aOrphan = orphanEdgeOf(c.a);
    const bOrphan = orphanEdgeOf(c.b);
    const aAnchored = anchoredEdgeOf(c.a);
    const bAnchored = anchoredEdgeOf(c.b);
    let conn: OrphanConnector | null = null;
    if (aOrphan && bAnchored) {
      conn = { orphanEdge: aOrphan, orphanQuantity: c.a, coreQuantity: c.b, coreEdge: bAnchored, dim: c.dim, sameKind: c.sameKind, sharedToken: c.sharedToken };
    } else if (bOrphan && aAnchored) {
      conn = { orphanEdge: bOrphan, orphanQuantity: c.b, coreQuantity: c.a, coreEdge: aAnchored, dim: c.dim, sameKind: c.sameKind, sharedToken: c.sharedToken };
    }
    if (conn) connectors.push(conn);
  }
  connectors.sort(
    (x, y) =>
      Number(y.sameKind) - Number(x.sameKind) ||
      x.orphanEdge.localeCompare(y.orphanEdge) ||
      x.orphanQuantity.localeCompare(y.orphanQuantity) ||
      x.coreQuantity.localeCompare(y.coreQuantity),
  );

  const connectedSameKind = new Set(
    connectors.filter((c) => c.sameKind).map((c) => c.orphanEdge),
  );
  const anyConnector = new Set(connectors.map((c) => c.orphanEdge));
  return {
    connectors,
    sameKindCount: connectors.filter((c) => c.sameKind).length,
    connectedOrphans: [...connectedSameKind].sort(),
    unconnectedOrphans: [...isolated].filter((id) => !anyConnector.has(id)).sort(),
  };
}
