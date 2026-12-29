/**
 * Lean targets for the conditional Landauer photon proposal and chain drafts.
 *
 * For a chain, the text names the theorem chain in the order the caller recorded,
 * checked against the compiled manifest copy. It is a target. The proof
 * body is absent. Nothing here is written into the catalog, the
 * formal-reference overlay, or the Lean manifest.
 *
 * A draft is a new target, so its `kind` is `derivation-step`, one of
 * `FORMAL_REF_KINDS`, stated as its own field and its own `-- kind:` line.
 * The covers line names the hypothesis the dimensional theorem leaves open
 * and does not begin with a kind word. A confirmation of a catalog id and a
 * restatement of a bridge are not new targets: no draft is made for them.
 * The import `PhysJS.Dimensional` is present when that filter named one of
 * its theorems. `Dim` is fixed at `n = 7` in the base order
 * `src/dimensional/types.ts` declares.
 *
 * @module atlas/proof-target
 */

import { canonicalByTarget } from '../canonical/registry.js';
import type { ChainCandidate } from '../composition/chain-candidate.js';
import { describeDerivedClaim } from '../composition/consequence.js';
import type { ProposedBridge } from '../composition/proposed-bridges.js';
import { divide, exactlyEquals } from '../dimensional/algebra.js';
import { ACTION, DIMENSIONLESS, ENERGY, FREQUENCY, TEMPERATURE } from '../dimensional/types.js';
import type { FormalRefKind } from '../relations/types.js';
import { physjsLeanFile, physjsTheorem } from './physjs-ref.js';

/** Marker before the draft object the manifest checker can read. @internal */
export const PROOF_TARGET_DRAFT_BEGIN = 'PROOF-TARGET-DRAFT-BEGIN';

/** Marker after the draft object. @internal */
export const PROOF_TARGET_DRAFT_END = 'PROOF-TARGET-DRAFT-END';

const MONOMIAL = 'PhysJS.Dimensional.monomial_form';
const RATIO = 'PhysJS.Dimensional.ratio_shape';
const PRODUCT = 'PhysJS.Dimensional.product_shape';
const POWER = 'PhysJS.Dimensional.ratio_power_invariant';

const DIMENSIONAL = new Set<string>([MONOMIAL, RATIO, PRODUCT, POWER]);

/**
 * The dimensional theorem this candidate names, when the filter named one.
 * A unique monomial is `monomial_form` even when the field was left blank.
 */
function dimensionalTheorem(candidate: ChainCandidate): string | undefined {
  if (candidate.theorem !== undefined && DIMENSIONAL.has(candidate.theorem)) {
    return candidate.theorem;
  }
  if (candidate.kind === 'unique-monomial') return MONOMIAL;
  return undefined;
}

/**
 * The kind of the target `candidate` would be. A unique monomial and an
 * unfixed shape are a step a derivation still has to close. A confirmation
 * names an id the catalog has and a restatement names a bridge it has, so
 * neither is a new target and both are refused.
 */
function draftKind(candidate: ChainCandidate): FormalRefKind {
  if (candidate.kind === 'confirmation' || candidate.kind === 'restatement') {
    throw new Error(`proof target: a ${candidate.kind} is not a new target; no draft is made for chain ${candidate.edgeIds.join(', ')}`);
  }
  return 'derivation-step';
}

/** Covers line: the hypothesis left open. It does not begin with a kind word; the kind is its own field. */
function coversLine(candidate: ChainCandidate): string {
  const theorem = dimensionalTheorem(candidate);
  if (theorem === MONOMIAL) {
    return (
      'PhysJS.Dimensional.monomial_form. The constant is unfixed. ' +
      'f(1,…,1) is unfixed. The exponent vector is a hypothesis. ' +
      'A unit change that can reach every positive tuple is a hypothesis.'
    );
  }
  if (theorem === PRODUCT) return 'PhysJS.Dimensional.product_shape. The constant is unfixed. f(1,1) is unfixed.';
  if (theorem === RATIO) return 'PhysJS.Dimensional.ratio_shape. The function of the ratio is unfixed.';
  if (theorem === POWER) return 'PhysJS.Dimensional.ratio_power_invariant. The real power p is unfixed.';
  return 'The constant is unfixed.';
}

function targetKey(candidate: ChainCandidate): string {
  if (candidate.id !== undefined && candidate.id.length > 0) return candidate.id;
  return `chain-${candidate.edgeIds.join('-')}`;
}

function leanIdent(id: string): string {
  const cleaned = id.replace(/[^A-Za-z0-9_]/g, '_').replace(/^_+/, '');
  const body = cleaned.length > 0 ? cleaned : 'target';
  return `PhysJS.ProofTarget.${body}`;
}

function assertTheorems(candidate: ChainCandidate, seedTheorems: readonly string[]): void {
  if (seedTheorems.length !== candidate.edgeIds.length) {
    throw new Error(
      `proof target: ${candidate.edgeIds.length} seed steps and ${seedTheorems.length} theorem names`,
    );
  }
  for (let i = 0; i < candidate.edgeIds.length; i++) {
    const id = candidate.edgeIds[i] as string;
    const given = seedTheorems[i] as string;
    const recorded = physjsTheorem(id);
    if (recorded !== undefined && recorded !== given) {
      throw new Error(
        `proof target: manifest copy records '${recorded}' for '${id}', not '${given}'`,
      );
    }
  }
}

/**
 * The draft the comment block renders.
 *
 * The fields are the ones the comment's JSON already carries. `kind` is a
 * {@link FormalRefKind}, `derivation-step` for every draft, and `covers`
 * does not repeat it. `leanProof` stays `absent`. This value is not a
 * manifest entry.
 *
 * @internal
 */
export interface ProofTargetDraft {
  readonly key: string;
  readonly bridgeId: string;
  readonly theorem: string;
  readonly kind: FormalRefKind;
  readonly covers: string;
  readonly coverage: string;
  readonly leanProof: 'absent';
  readonly axioms: readonly string[];
}

/**
 * The draft `emitProofTarget` renders into the comment block.
 *
 * `seedTheorems` is one PhysJS theorem name per seed step, in chain order.
 * A name that disagrees with the compiled manifest copy is refused, and so
 * is a confirmation or a restatement candidate, which is not a new target.
 * The object is not written anywhere.
 *
 * @internal
 */
export function proofTargetDraft(
  candidate: ChainCandidate,
  seedTheorems: readonly string[],
): ProofTargetDraft {
  const kind = draftKind(candidate);
  assertTheorems(candidate, seedTheorems);
  const key = targetKey(candidate);
  return {
    key,
    bridgeId: key,
    theorem: leanIdent(key),
    kind,
    covers: coversLine(candidate),
    coverage: 'statement skeleton only',
    leanProof: 'absent',
    axioms: [],
  };
}

/** Accept only the reviewed canonical elimination, including the dimensionless ln 2. */
function photonTarget(p: ProposedBridge): string {
  if (p.id !== 'IC-erasure-energy--photon-energy--nu' || p.status !== 'unadjudicated') {
    throw new Error('proof target: unsupported proposal, expected unadjudicated Landauer photon');
  }
  const { identification, sourceEquationIds, solvedFor } = p.derivedFrom;
  if (identification.a !== 'erasure-energy' || identification.b !== 'photon-energy' ||
      identification.dim !== '[energy]') {
    throw new Error('proof target: missing erasure-energy and photon-energy identification');
  }
  const sources = [identification.a, identification.b].map(canonicalByTarget);
  if (sourceEquationIds.length !== sources.length ||
      sources.some((matches, i) => matches.length !== 1 || matches[0].id !== sourceEquationIds[i])) {
    throw new Error('proof target: require unique canonical source equations for erasure and photon energy in that order');
  }
  if (solvedFor !== 'nu' || p.target.name !== 'nu' || p.dimensionalSignature !== '[frequency]' ||
      !exactlyEquals(p.target.dim, FREQUENCY)) {
    throw new Error('proof target: expected ordinary frequency nu in Hz');
  }
  if (p.governing.length !== 1 || p.governing[0].name !== 'temperature' ||
      !exactlyEquals(p.governing[0].dim, TEMPERATURE)) {
    throw new Error('proof target: expected temperature in kelvin as the sole input');
  }
  const ast = p.scalarAst;
  const factors = [['k_B', divide(ENERGY, TEMPERATURE)], ['ln2', DIMENSIONLESS],
    ['temperature', TEMPERATURE]] as const;
  const numerator = ast?.kind === 'op' && ast.op === '/' && ast.args.length === 2
    ? ast.args[0] : undefined;
  const denominator = ast?.kind === 'op' ? ast.args[1] : undefined;
  if (numerator?.kind !== 'op' || numerator.op !== '*' || numerator.args.length !== factors.length ||
      !factors.every(([name, dim], i) => {
        const term = numerator.args[i];
        return term?.kind === 'symbol' && term.name === name && exactlyEquals(term.dim, dim);
      }) || denominator?.kind !== 'symbol' || denominator.name !== 'h' ||
      !exactlyEquals(denominator.dim, ACTION)) {
    throw new Error('proof target: unsupported expression, expected k_B * ln2 * temperature / h');
  }

  if (describeDerivedClaim(p).relation === 'known-law') {
    throw new Error('proof target: this proposal re-derives a known law');
  }
  // Locate the shared module via its indexed declaration. The be-16 result
  // supplies no energy identification and is not used as a proof of PE-1.
  const file = physjsLeanFile('PhysJS.Landauer.erasure_eq');
  return [
    `import lean.${file.replace(/\.lean$/, '')}`,
    '',
    '-- PE-1 v1, conditional scalar identity only. No emission claim.',
    '-- SI: k in J/K, h in J s, T in K, ν in Hz. Both energies in J.',
    '-- E_min is the isothermal quasi-static one-bit bound.',
    'example (k h T ν E_min E_ph : ℝ)',
    '    (hk : 0 < k) (hh : 0 < h) (hT : 0 ≤ T)',
    '    (bound : E_min = k * T * Real.log 2) (planck : E_ph = h * ν)',
    '    (identify : E_min = E_ph) :',
    '    ν = k * T * Real.log 2 / h ∧ 0 ≤ ν := by',
    '  exact PhysJS.Landauer.photon_frequency k h T ν E_min E_ph hk hh hT bound planck identify',
    '',
  ].join('\n');
}

/**
 * Emit an executable Lean example for the supported conditional proposal,
 * or a Lean statement skeleton for a chain with explicit seed theorems.
 * @throws Error for unsupported proposals, altered expressions or invalid seeds.
 *
 * The comment lines and the JSON between the markers are
 * {@link proofTargetDraft}. The returned text is not written anywhere.
 *
 * @internal
 */
export function emitProofTarget(
  candidate: ChainCandidate,
  seedTheorems: readonly string[],
): string;
export function emitProofTarget(proposal: ProposedBridge): string;
export function emitProofTarget(
  candidate: ChainCandidate | ProposedBridge,
  seedTheorems?: readonly string[],
): string {
  if (!('kind' in candidate)) return photonTarget(candidate);
  if (!seedTheorems) throw new Error('proof target: chain requires seed theorems');
  const draft = proofTargetDraft(candidate, seedTheorems);
  const theorem = dimensionalTheorem(candidate);
  const lines: string[] = [
    '-- PROOF TARGET',
    '-- statement skeleton only',
    '-- proof body absent',
    '-- not a catalog entry',
    '-- not a formalRef',
    '',
  ];
  if (theorem !== undefined) {
    lines.push('import PhysJS.Dimensional', '');
  }
  lines.push('-- theorem chain');
  for (const name of seedTheorems) {
    lines.push(`-- theorem: ${name}`);
  }
  lines.push('', `-- kind: ${draft.kind}`, `-- covers: ${draft.covers}`, '');
  if (theorem !== undefined) {
    lines.push(
      '-- Dim : Fin 7 → ℚ',
      '-- base order: L, M, T, I, Theta, N, J',
      '',
    );
  }
  lines.push(`-- target id: ${draft.key}`, `-- statement: ${draft.theorem} : Prop`, '');
  lines.push(PROOF_TARGET_DRAFT_BEGIN, JSON.stringify(draft, null, 2), PROOF_TARGET_DRAFT_END, '');
  return lines.join('\n');
}
