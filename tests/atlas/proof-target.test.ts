/**
 * Step 9 of the bridge-discovery pipeline. A chain candidate becomes a
 * Lean statement skeleton and the theorem chain of its seed steps.
 * The skeleton is a target. The manifest checker reports a problem on
 * the draft inside it.
 *
 * Control: an emitter path that marks leanProof complete and attaches
 * propext, Classical.choice, and Quot.sound clears that leanProof
 * problem. The skeleton must not take that path.
 */

import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { deriveProposedBridges } from '../../src/composition/proposed-bridges.js';
import { formalRefCarriers } from '../../src/atlas/formal-ref-carriers.js';
import {
  emitProofTarget,
  proofTargetDraft,
  PROOF_TARGET_DRAFT_BEGIN,
  PROOF_TARGET_DRAFT_END,
} from '../../src/atlas/proof-target.js';
import {
  physjsManifestProblems,
  physjsTheorem,
  type PhysjsManifestFile,
} from '../../src/atlas/physjs-ref.js';
import { BRIDGE_EQUATIONS } from '../../src/bridges/index.js';
import { FORMAL_REF_KINDS } from '../../src/relations/types.js';
import type { ChainCandidate } from '../../src/composition/chain-candidate.js';
import { scanFileImports } from '../../tools/layer-order/check.js';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const sourcePath = resolve(root, 'src/atlas/proof-target.ts');
const manifest = JSON.parse(
  readFileSync(resolve(root, 'formal/lean/manifest.json'), 'utf8'),
) as PhysjsManifestFile;

const THREE_AXIOMS = ['propext', 'Classical.choice', 'Quot.sound'] as const;

/** A draft carries the manifest entry's fields, `kind` included, but is not an entry: its proof is absent, so the manifest check refuses it. */
type DraftEntry = Pick<
  PhysjsManifestFile['entries'][number],
  'key' | 'bridgeId' | 'theorem' | 'kind' | 'covers' | 'coverage' | 'leanProof' | 'axioms'
>;

/** A covers text that opens with a kind word (`derivation-step:`, `confirmation:`, …). */
const LEADING_KIND = /^[a-z-]+:/;

const carriers = formalRefCarriers();

const thermal = physjsTheorem('be-12');
const hall = physjsTheorem('be-55');

const monomial: ChainCandidate = {
  kind: 'unique-monomial',
  edgeIds: ['be-12', 'be-55'],
  theorem: 'PhysJS.Dimensional.monomial_form',
  id: 'chain-be-12-be-55',
};

function sourceText(): string {
  return readFileSync(sourcePath, 'utf8');
}

function codeWithoutComments(source: string): string {
  return source
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/(^|[^:'"`])\/\/.*$/gm, '$1');
}

function theoremChain(text: string): string[] {
  return text
    .split('\n')
    .filter((line) => line.startsWith('-- theorem: '))
    .map((line) => line.slice('-- theorem: '.length));
}

function coversOf(text: string): string {
  const line = text.split('\n').find((row) => row.startsWith('-- covers: '));
  expect(line, 'covers line').toBeDefined();
  return (line as string).slice('-- covers: '.length);
}

function draftEntry(text: string): DraftEntry {
  const start = text.indexOf(PROOF_TARGET_DRAFT_BEGIN);
  const end = text.indexOf(PROOF_TARGET_DRAFT_END);
  expect(start).toBeGreaterThanOrEqual(0);
  expect(end).toBeGreaterThan(start);
  return JSON.parse(
    text.slice(start + PROOF_TARGET_DRAFT_BEGIN.length, end).trim(),
  ) as DraftEntry;
}

function problemsFor(entry: DraftEntry): string[] {
  return physjsManifestProblems({
    manifest: { ...manifest, entries: [entry as PhysjsManifestFile['entries'][number]] },
    bridges: carriers,
  });
}

function leanProofProblem(problems: readonly string[]): boolean {
  return problems.some(
    (problem) => problem.includes('leanProof') && problem.includes("expected 'complete'"),
  );
}

function markedCompleteWithAxioms(entry: DraftEntry): boolean {
  return (
    entry.leanProof === 'complete' &&
    entry.axioms.length === THREE_AXIOMS.length &&
    entry.axioms.every((axiom, i) => axiom === THREE_AXIOMS[i])
  );
}

describe('emitProofTarget', () => {
  it('reads seed theorems from the manifest copy and prints them in chain order', () => {
    expect(thermal).toBe('PhysJS.ThermalDeBroglie.wavelength_eq');
    expect(hall).toBe('PhysJS.QuantumHall.reciprocal');
    const theorems = [thermal as string, hall as string];
    const alphabetical = [...theorems].sort();
    expect(alphabetical).not.toEqual(theorems);

    const catalog = BRIDGE_EQUATIONS;
    const catalogIds = BRIDGE_EQUATIONS.map((entry) => entry.id);
    const text = emitProofTarget(monomial, theorems);

    expect(theoremChain(text)).toEqual(theorems);
    expect(text.indexOf(theorems[0] as string)).toBeLessThan(text.indexOf(theorems[1] as string));
    expect(BRIDGE_EQUATIONS).toBe(catalog);
    expect(BRIDGE_EQUATIONS.map((entry) => entry.id)).toEqual(catalogIds);
  });

  it('a dimensional survivor is a derivation-step and imports PhysJS.Dimensional', () => {
    const text = emitProofTarget(monomial, [thermal as string, hall as string]);
    const covers = coversOf(text);
    const draft = proofTargetDraft(monomial, [thermal as string, hall as string]);
    expect(draft.kind).toBe('derivation-step');
    expect((FORMAL_REF_KINDS as readonly string[]).includes(draft.kind)).toBe(true);
    expect(text).toContain('-- kind: derivation-step');
    expect(covers).not.toMatch(LEADING_KIND);
    for (const kind of FORMAL_REF_KINDS) expect(covers.startsWith(kind), kind).toBe(false);
    expect(covers).toContain('PhysJS.Dimensional.monomial_form');
    expect(covers).toContain('unfixed');
    expect(covers).toContain('f(1,…,1)');
    expect(covers).toMatch(/exponent vector/);
    expect(covers).toMatch(/unit change/);
    expect(text).toContain('import PhysJS.Dimensional');
    expect(text).toContain('Fin 7');
    expect(text).toContain('L, M, T, I, Theta, N, J');
    expect(text).toContain('-- PROOF TARGET');
    expect(text).toContain('statement skeleton only');
    expect(text).toContain('proof body absent');
    expect(text).not.toMatch(/\bsorry\b/);
    expect(text).not.toMatch(/:=\s*by\b/);
    expect(text).not.toContain(':=');
    expect(text).not.toContain('leanProof: complete');
    expect(text).not.toContain('"leanProof": "complete"');
  });

  it('names the unfixed hypothesis for each dimensional theorem', () => {
    const shapes: readonly { theorem: string; needle: string }[] = [
      { theorem: 'PhysJS.Dimensional.product_shape', needle: 'f(1,1)' },
      { theorem: 'PhysJS.Dimensional.ratio_shape', needle: 'function of the ratio' },
      { theorem: 'PhysJS.Dimensional.ratio_power_invariant', needle: 'real power p' },
    ];
    for (const shape of shapes) {
      const text = emitProofTarget(
        {
          kind: 'unfixed-shape',
          edgeIds: ['be-12'],
          theorem: shape.theorem,
          id: 'chain-be-12',
        },
        [thermal as string],
      );
      const covers = coversOf(text);
      expect(covers, shape.theorem).not.toMatch(LEADING_KIND);
      expect(text, shape.theorem).toContain('-- kind: derivation-step');
      expect(draftEntry(text).kind, shape.theorem).toBe('derivation-step');
      expect(covers, shape.theorem).toContain(shape.theorem);
      expect(covers, shape.theorem).toContain('unfixed');
      expect(covers, shape.theorem).toContain(shape.needle);
      expect(text, shape.theorem).toContain('import PhysJS.Dimensional');
    }
  });

  it('the comment block is the draft object', () => {
    const theorems = [thermal as string, hall as string];
    const draft = proofTargetDraft(monomial, theorems);
    const text = emitProofTarget(monomial, theorems);
    expect(draft.leanProof).toBe('absent');
    expect(draft.axioms).toEqual([]);
    expect(draftEntry(text)).toEqual(draft);
    expect(coversOf(text)).toBe(draft.covers);
    expect(text).toContain(`-- target id: ${draft.key}`);
    expect(text).toContain(`-- statement: ${draft.theorem} : Prop`);
    const start = text.indexOf(PROOF_TARGET_DRAFT_BEGIN);
    const end = text.indexOf(PROOF_TARGET_DRAFT_END);
    expect(text.slice(start + PROOF_TARGET_DRAFT_BEGIN.length, end).trim()).toBe(
      JSON.stringify(draft, null, 2),
    );
    const mutated = { ...draft, leanProof: 'complete' as const, axioms: [...THREE_AXIOMS] };
    expect(leanProofProblem(problemsFor(mutated))).toBe(false);
    expect(problemsFor(mutated).length).toBeGreaterThan(0);
    const index = readFileSync(resolve(root, 'src/index.ts'), 'utf8');
    const atlasPublic = readFileSync(resolve(root, 'src/atlas/public.ts'), 'utf8');
    expect(index).not.toContain('proofTargetDraft');
    expect(atlasPublic).not.toContain('proofTargetDraft');
  });

  it('the manifest checker reports a leanProof problem on the stub', () => {
    const text = emitProofTarget(monomial, [thermal as string, hall as string]);
    const entry = draftEntry(text);
    expect(entry.key).toBe('chain-be-12-be-55');
    expect(entry.bridgeId).toBe(entry.key);
    expect(entry.leanProof).toBe('absent');
    expect(entry.axioms).toEqual([]);
    expect(entry.coverage).not.toBe('covers its statement only');
    const problems = problemsFor(entry);
    expect(problems.length).toBeGreaterThan(0);
    expect(leanProofProblem(problems)).toBe(true);
    expect(markedCompleteWithAxioms(entry)).toBe(false);
  });

  it('CONTROL: leanProof complete and the three axioms clear the leanProof problem', () => {
    const text = emitProofTarget(monomial, [thermal as string, hall as string]);
    const entry = draftEntry(text);
    expect(leanProofProblem(problemsFor(entry))).toBe(true);
    const forged: DraftEntry = {
      ...entry,
      leanProof: 'complete',
      axioms: [...THREE_AXIOMS],
    };
    expect(markedCompleteWithAxioms(forged)).toBe(true);
    expect(leanProofProblem(problemsFor(forged))).toBe(false);
    expect(problemsFor(forged).length).toBeGreaterThan(0);
  });

  it('an unfixed shape with no named theorem is a derivation-step and does not import PhysJS.Dimensional', () => {
    const text = emitProofTarget({ kind: 'unfixed-shape', edgeIds: ['be-12'] }, [thermal as string]);
    expect(coversOf(text)).toBe('The constant is unfixed.');
    expect(draftEntry(text).kind).toBe('derivation-step');
    expect(text).not.toContain('import PhysJS.Dimensional');
  });

  it('refuses a confirmation and a restatement: neither is a new target', () => {
    expect(() =>
      emitProofTarget({ kind: 'confirmation', edgeIds: ['be-55', 'be-12'], catalogId: 12 }, [hall as string, thermal as string]),
    ).toThrow(/a confirmation is not a new target/);
    expect(() =>
      proofTargetDraft(
        { kind: 'restatement', edgeIds: ['be-12'], canonicalId: 'CE-x', restatesBridge: 'be-12' },
        [thermal as string],
      ),
    ).toThrow(/a restatement is not a new target/);
  });

  it('refuses a theorem name that is not the manifest copy', () => {
    expect(() =>
      emitProofTarget(monomial, ['PhysJS.NotOn.the_copy', hall as string]),
    ).toThrow(/manifest copy records 'PhysJS\.ThermalDeBroglie\.wavelength_eq'/);
  });

  it('does not call the formal-reference builder and does not write a catalog or a manifest', () => {
    const body = codeWithoutComments(sourceText());
    expect(scanFileImports(sourceText()).sort()).toEqual(
      [
        '../canonical/registry.js',
        '../composition/chain-candidate.js', '../composition/consequence.js', '../composition/proposed-bridges.js',
        '../dimensional/algebra.js', '../dimensional/types.js',
        '../relations/types.js', './physjs-ref.js',
      ].sort(),
    );
    for (const word of [
      'physjsFormalRef(',
      'deriveEvidence(',
      'writeFile',
      'BRIDGE_EQUATIONS',
      'PHYSJS_ENTRIES',
      'catalog-formal-ref',
      'manifest.json',
      'sorry',
      "leanProof: 'complete'",
      '"leanProof": "complete"',
    ]) {
      expect(body.includes(word), word).toBe(false);
    }
  });
});

describe('conditional Landauer photon proof target', () => {
  const proposals = deriveProposedBridges();
  const pilot = proposals.find(p => p.id === 'IC-erasure-energy--photon-energy--nu')!;
  const other = proposals.find(p => p.id === 'IC-photon-energy--rest-energy--mass')!;

  it('emits an executable statement with both laws and the extra identification visible', () => {
    const text = emitProofTarget(pilot);
    // The module cannot import itself. Its final example must otherwise
    // be byte-for-byte identical to the standalone source checked by users.
    const module = readFileSync(resolve(root, 'lean/Landauer.lean'), 'utf8');
    const marker = '-- Emitted example checked by the Lean build.\n';
    expect(module.split(marker)).toHaveLength(2);
    expect(text).toBe('import lean.Landauer\n\n' + module.split(marker)[1]);
    expect(text).toContain('example (k h T ν E_min E_ph : ℝ)');
    expect(text).toContain('(hk : 0 < k) (hh : 0 < h) (hT : 0 ≤ T)');
    expect(text).toContain('(bound : E_min = k * T * Real.log 2)');
    expect(text).toContain('(planck : E_ph = h * ν)');
    expect(text).toContain('(identify : E_min = E_ph)');
    expect(text).toContain('ν = k * T * Real.log 2 / h ∧ 0 ≤ ν');
    expect(text).toContain('PhysJS.Landauer.photon_frequency');
    expect(text).not.toMatch(/\bsorry\b|formalRef|leanProof/);
    expect(pilot.status).toBe('unadjudicated');
  });

  it('refuses a different proposal or an altered source, observable, dimension or expression', () => {
    expect(() => emitProofTarget(other)).toThrow(/unsupported proposal/);
    const from = pilot.derivedFrom;
    expect(() => emitProofTarget({ ...pilot, derivedFrom: {
      ...from, sourceEquationIds: ['be-16', 'CE-planck-einstein'],
    } })).toThrow(/source equations/);
    expect(() => emitProofTarget({ ...pilot, derivedFrom: {
      ...from, identification: { ...from.identification, a: 'rest-energy' },
    } })).toThrow(/identification/);
    expect(() => emitProofTarget({ ...pilot, target: other.target })).toThrow(/frequency/);
    expect(() => emitProofTarget({ ...pilot, governing: [] })).toThrow(/temperature/);
    expect(() => emitProofTarget({ ...pilot, scalarAst: other.scalarAst })).toThrow(/expression/);
    const altered = structuredClone(pilot.scalarAst);
    if (altered.kind !== 'op' || altered.args[1].kind !== 'symbol') throw Error('expected division by h');
    altered.args[1].name = 'hbar';
    expect(() => emitProofTarget({ ...pilot, scalarAst: altered })).toThrow(/expression/);
  });
});
