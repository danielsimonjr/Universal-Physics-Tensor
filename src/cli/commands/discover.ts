/**
 * `upt discover` — vet the link candidates through the inference suite, and
 * (with `--derive`) emit the algebraic identity-consequence proposals.
 * Transposed verbatim from bin/upt.mjs's `parseDiscoveryOpts()`/`discoverCmd()`/
 * `deriveCmd()` (lines 592-713), plus `--json`. `parseDiscoveryOpts` itself
 * moved to `_discovery-opts.ts` so `map`'s `--proposed` overlay can share it.
 */
import type { FlagSpec } from '../args.js';
import { registerCommand, type Command, type CommandCtx } from '../command.js';
import { commandHelp, JSON_FLAG, sourceFlag } from '../flag-help.js';
import { resolveGraph, groundTruthAnchor, groundTruthLine } from '../graphs.js';
import { emitJson } from '../output.js';
import { formatSubstitution, parseDiscoveryOpts } from './_discovery-opts.js';
import { UsageError } from '../errors.js';
import type { VettedCandidate } from '../../composition/discovery.js';
import type { AnnotatedCandidate } from '../../composition/adjudication.js';
import type { AdjudicationVerdict } from '../../bridges/catalog-types.js';
import { DISCOVER_MAX_ORDERS_DEFAULT } from '../library-defaults.js';
import { adjudicationSourceUrls } from '../published-url.js';
import type { ConsequenceSignal, ConsequenceEvidence } from '../../composition/consequence.js';

/** `annotated` (adjudication layer) composed with the consequence layer —
 *  both are `VettedCandidate & {...}` intersections, so a candidate carries
 *  both `adjudication?` and `consequence?` after composition. */
type FullyAnnotatedCandidate = AnnotatedCandidate & {
  readonly consequence?: {
    readonly signal: ConsequenceSignal;
    readonly evidence: readonly ConsequenceEvidence[];
  };
};

const FLAGS: FlagSpec[] = [
  sourceFlag('catalog', 'Which graph to read: catalog, canonical, or both. canonical excludes bridges.'),
  {
    name: '--max-orders',
    valueStyle: 'attached',
    description: 'Magnitude-clash threshold. A larger value keeps more pairs promising.',
    defaultValue: DISCOVER_MAX_ORDERS_DEFAULT,
  },
  {
    name: '--anchor',
    valueStyle: 'attached',
    repeatable: true,
    description: 'Override a numeric anchor as k=v or k=v,k2=v2.',
    defaultValue: 'mass=M_sun',
  },
  {
    name: '--derive',
    valueStyle: 'none',
    description:
      'For each promising identification (either tier), print the one algebraic relation it implies, and say when the identification had no magnitude evidence. That relation is not a bridge.',
  },
  {
    name: '--show-adjudicated',
    valueStyle: 'none',
    description: 'List candidates a physicist has already adjudicated, with the recorded verdict in text. JSON always retains adjudicated rows unless an evidence filter hides them.',
  },
  {
    name: '--require-falsifier',
    valueStyle: 'none',
    description: 'Hide promising rows (either tier) that no independent falsifier ran on and survived, counted per tier.',
  },
  {
    name: '--substitutions',
    valueStyle: 'none',
    description: 'Include downstream evaluation, domain refusals and abstentions for representative inputs. Cannot be combined with --derive.',
  },
  {
    name: '--require-evaluated-substitution',
    valueStyle: 'none',
    description: 'Hide promising candidates without an evaluated downstream substitution. Implies --substitutions and cannot be combined with --derive.',
  },
  JSON_FLAG,
];

const ADJUDICATION_URLS = adjudicationSourceUrls().join('\n        ');

const HELP = `upt discover [--source=catalog|canonical|both]
        VET the link candidates through the inference suite: hypothesise
        each identification a≡b and test whether it merges disconnected
        physics, unlocks quantities, and stays numerically consistent.
        Ranks promising / promising, magnitude unchecked / inert / contradictory.
        A row that merges, unlocks and survives every falsifier that ran is
        'promising' only when the magnitude falsifier ran on it and could have
        failed (both endpoints have a representative magnitude, and the ratio
        is not fixed by the graph at every anchor); otherwise it is 'promising,
        magnitude unchecked' (promising-unchecked in --json). The two tiers are
        counted and listed apart and never added. Scoped relations already
        entailed by the equations are listed separately from identity candidates.
        --source=canonical runs the funnel on the standard-physics L-layer
        ALONE (bridges excluded) — new candidates from established physics,
        and a self-consistency check (expect 0 contradictory).
        --derive emits, for each promising identification of either tier, the ONE
        algebraic relation it implies (monomial elimination) as an UNADJUDICATED,
        math-only proposal — NOT a bridge (Part-VI §XXVII-B), and says when the
        identification had no magnitude evidence. Pairs with --source=canonical.
        A magnitude comes from the sourced table, else a constant the graph
        fixes, else the quantity's own equation evaluated from the table and
        the constants (used only at a propagated σ of at most one decade),
        else the anchor; the MAGNITUDE-CLASH list marks the last two.
        --max-orders=N tunes the magnitude-clash threshold (default ${DISCOVER_MAX_ORDERS_DEFAULT}); looser N
        keeps more candidates 'promising', tighter N falsifies more as clashes.
        --anchor=k=v[,k2=v2] overrides the numeric anchor (default mass=M_sun)
        for the consistency/closure check. Both reshape the candidate pool that
        --derive consumes. T, temperature, temp, and T_K on an anchor are
        kelvin: an energy is k_B T, and any other dimension is an error.
        Candidates a physicist has already adjudicated
        (${ADJUDICATION_URLS})
        fold out of the two PROMISING lists by default (decoy/entailed verdicts only —
        review memory, not a re-litigation prompt); --show-adjudicated lists them
        again with their recorded verdict.
        Each row of either PROMISING list states its readiness dimension by dimension —
        structure, kind, which independent falsifiers (magnitude, axis,
        consequence) ran and survived or abstained — and what would make it
        testable: the identity premise, the missing magnitudes and regimes,
        and the observation that would test it. An abstention is a missing
        test, never a pass. --require-falsifier hides promising rows (either
        tier) that no independent falsifier ran on and survived, counts them per
        tier, and lists the encoded bridges that already carry a falsifier (a
        confrontation, a counterexample, or a regime inequality).`;

const EPISTEMICS =
  '⚠ a REVIEW SURFACE: `promising` means "worth a physicist\'s minute", not "true".\n' +
  '  Each candidate hypothesises an identification a≡b and tests its consequences.\n' +
  '  `promising-unchecked` is the same structure with no magnitude evidence; the two are never added.';

const DERIVE_EPISTEMICS =
  '⚠ Each is the ALGEBRAIC CONSEQUENCE of an unadjudicated identification — NOT a new\n' +
  '  relation and NOT a bridge. No mechanism asserted. Promotion to the catalog needs\n' +
  '  adversarial + literature review (Part-VI §XXVII-B). The enumerator proposes; humans dispose.';

// ── discover --derive (identity-consequence proposals) ────────────────────

/**
 * Sample values for GENERIC quantities, which the representative-value table
 * leaves out on purpose. A proposal is evaluated only when every free input
 * has a sourced sample: this command once put 300 into every input, a Hubble
 * rate of 300 s⁻¹ among them (persona finding D5).
 */
const GENERIC_SAMPLES: Readonly<Record<string, { value: number; source: string }>> = {
  temperature: { value: 300, source: 'room temperature, 300 K' },
};
function deriveReport(
  api: CommandCtx['api'],
  proposals: ReturnType<typeof derivedWithEvidence>,
  label: string,
  anchorLine: string,
  out: (line?: string) => void
): void {
  out(`\nDerived identity-consequence PROPOSALS — UNADJUDICATED, math-only  [source: ${label}]`);
  out(`  ${anchorLine}`);
  out(DERIVE_EPISTEMICS + '\n');
  if (!proposals.length) {
    out('  no admissible proposal (need two fully-quantitative, monomial canonical targets).');
    return;
  }
  for (const p of proposals) {
    let approx = '';
    const governing = p.governing || [];
    const sampleOf = (name: string) => api.REPRESENTATIVE_VALUES[name] ?? GENERIC_SAMPLES[name];
    const missing = governing.filter((g) => sampleOf(g.name) === undefined).map((g) => g.name);
    if (missing.length > 0) {
      approx = `  (no sourced sample value for ${missing.join(', ')}; not evaluated)`;
    } else {
      try {
        const vals = Object.fromEntries(governing.map((g) => [g.name, sampleOf(g.name)!.value]));
        const at = governing
          .map((g) => `${g.name}=${sampleOf(g.name)!.value} [${sampleOf(g.name)!.source}]`)
          .join(', ');
        approx = `  ≈ ${api.formatQuantity(p.evaluate(vals))}${at ? ` (${at})` : ''}`;
      } catch (e) {
        // A proposal that cannot be evaluated at its samples says so and why; it is not shown as
        // though it had no sample. Only an `Error` is a refusal of the formula: anything else is a defect.
        if (!(e instanceof Error)) throw e;
        approx = `  (not evaluated at the sample values: ${e.message})`;
      }
    }
    out(`  ${p.id}`);
    out(`      ${p.formulaLatex}      ${p.dimensionalSignature}${approx}`);
    out(
      `      from: ${p.derivedFrom.identification.a} ≟ ${p.derivedFrom.identification.b}` +
        `  (${p.derivedFrom.sourceEquationIds[0]} = ${p.derivedFrom.sourceEquationIds[1]}); solved for ${p.derivedFrom.solvedFor}`
    );
    if (!p.derivedFrom.identification.magnitudeEvidence) {
      out('      magnitude: no evidence — the identification is promising, magnitude unchecked (the magnitude falsifier never tested it)');
    }
    if (p.alsoDerivableFrom && p.alsoDerivableFrom.length) {
      out(`      also derivable from: ${p.alsoDerivableFrom.join('; ')}`);
    }
    const c = p.claim;
    out(`      evidence gaps: ${p.evidence.grounding.gaps.join(', ') || 'none recorded'}`);
    out(`      observation: ${p.evidence.readiness.observation}`);
    out(
      c.relation === 'known-law'
        ? `      status: known law — re-derives ${c.canonicalMatch.id}; the identification ${c.premise} is still unadjudicated`
        : `      status: conditional identity — holds only if ${c.premise} (unadjudicated); untested`,
    );
    out(`      meaning: ${c.symbol.meaning}`);
    out(
      `      assumptions carried: ${c.assumptions.map((a) => `${a.equation}: ${a.assumptions.join(', ') || 'none stated'}`).join('; ')}`,
    );
    const governingSet = `{${p.governing.map((g) => g.name).join(', ')}}`;
    out(
      `      canonical match: ${c.canonicalMatch.id ?? 'none'} — ${c.canonicalMatch.sameTarget} registry equation(s) target ` +
        `${p.target.name}, ${c.canonicalMatch.sameTargetAndGoverning} with governing ${governingSet}; ` +
        'scope: this registry only, not physics at large',
    );
  }
  out('');
}

/** Keep the derivation and its source-candidate evidence together for both outputs. */
function derivedWithEvidence(api: CommandCtx['api'], candidates: readonly FullyAnnotatedCandidate[]) {
  const key = (a: string, b: string) => [a, b].sort().join('\0');
  const byPair = new Map(candidates.map((candidate) => [key(candidate.a, candidate.b), candidate]));
  return api.deriveProposedBridges(candidates).map((proposal) => {
    const { a, b } = proposal.derivedFrom.identification;
    const candidate = byPair.get(key(a, b))!;
    const signal = candidate.consequence?.signal;
    return {
      ...proposal,
      claim: api.describeDerivedClaim(proposal),
      evidence: {
        grounding: api.describeGrounding(candidate, signal),
        readiness: api.describeReadiness(candidate, signal),
      },
    };
  });
}

function substitutionSummary(row: VettedCandidate) {
  const summary = { evaluated: 0, refused: 0, abstained: 0 };
  for (const check of row.substitutions ?? []) summary[check.status]++;
  return summary;
}

/** Verdicts that fold a candidate out of the printed PROMISING list by
 *  default — review memory, not news. `deferred`/`genuine` stay listed
 *  (see the module-level docstring on `AdjudicationVerdict`). */
function foldsOut(verdict: AdjudicationVerdict): boolean {
  return verdict === 'decoy' || verdict === 'entailed';
}

/** Tally an annotated candidate set's recorded verdicts, for `--json`'s
 *  `adjudicationSummary` (over ALL candidates, every funnel bucket). */
function summarizeAdjudications(
  candidates: readonly AnnotatedCandidate[]
): { total: number; genuine: number; decoy: number; entailed: number; deferred: number } {
  const summary = { total: 0, genuine: 0, decoy: 0, entailed: 0, deferred: 0 };
  for (const c of candidates) {
    if (!c.adjudication) continue;
    summary.total++;
    summary[c.adjudication.verdict]++;
  }
  return summary;
}

/** The reconciling line printed under PROMISING when some of it carries a
 *  recorded verdict — so the folded/shorter list never looks inconsistent
 *  against the funnel line's raw promising count. */
function adjudicationSummaryLine(promising: readonly AnnotatedCandidate[], promisingCount: number, tierLabel: string): string {
  const adjudicated = promising.filter((r) => r.adjudication);
  const counts = { genuine: 0, decoy: 0, entailed: 0, deferred: 0 };
  let folded = 0;
  for (const r of adjudicated) {
    const v = r.adjudication!.verdict;
    counts[v]++;
    if (foldsOut(v)) folded++;
  }
  const parts = (['decoy', 'entailed', 'deferred', 'genuine'] as const)
    .filter((v) => counts[v] > 0)
    .map((v) => `${counts[v]} ${v}`);
  const total = adjudicated.length;
  const verb = total === 1 ? 'carries' : 'carry';
  const noun = total === 1 ? 'a recorded verdict' : 'recorded verdicts';
  const foldNote = folded === total ? '— folded' : folded === 0 ? '— shown below' : `— ${folded} folded`;
  return `  adjudicated: ${total} of the ${promisingCount} ${tierLabel} ${verb} ${noun} (${parts.join(', ')}) ${foldNote}; --show-adjudicated to list`;
}

/** How far one promising tier is from evidence. */
interface Readiness {
  count: number;
  mechanismTested: number;
  dataTested: number;
  withoutMagnitudeEvidence: number;
  axisUnresolved: number;
  entailedConsequence: number;
}

/** Encoded bridges that already carry a falsifier. Not discovery rows. */
function encodedFalsifiers(api: CommandCtx['api']): readonly string[] {
  const lines: string[] = [];
  for (const id of [...api.CONFRONTATIONS.keys()].sort((a, b) => a - b)) {
    lines.push(`be-${id} (confrontation)`);
  }
  for (const f of api.ATLAS_FAMILIES) {
    for (const b of f.bridges) {
      const cx = b.counterexamples.length;
      const ineq = b.regime.inequalities.length;
      if (cx === 0 && ineq === 0) continue;
      const bits = [
        cx > 0 ? `${cx} counterexample${cx === 1 ? '' : 's'}` : '',
        ineq > 0 ? `${ineq} regime inequalit${ineq === 1 ? 'y' : 'ies'}` : '',
      ].filter((s) => s !== '');
      lines.push(`${b.id} (${bits.join(', ')})`);
    }
  }
  return lines;
}

/** The two promising tiers, in print order, with the label each is printed under. */
const TIERS = [
  { verdict: 'promising', label: 'promising', heading: 'PROMISING (merges disconnected physics, unlocks quantities, stays consistent, and the magnitude falsifier ran and survived):' },
  {
    verdict: 'promising-unchecked',
    label: 'promising, magnitude unchecked',
    heading:
      'PROMISING, MAGNITUDE UNCHECKED (the same structure; the magnitude falsifier abstained or its pass is fixed by the graph at every anchor, so it never tested the row):',
  },
] as const satisfies readonly { verdict: VettedCandidate['verdict']; label: string; heading: string }[];

/** How far one promising tier is from evidence, counted from candidate fields. */
function readinessOf(
  api: CommandCtx['api'],
  candidates: readonly FullyAnnotatedCandidate[],
  verdict: VettedCandidate['verdict'],
): Readiness {
  const p = candidates.filter((c) => c.verdict === verdict);
  const g = p.map((c) => api.describeGrounding(c, c.consequence?.signal));
  return {
    count: p.length,
    mechanismTested: g.filter((x) => x.mechanismTested).length,
    dataTested: g.filter((x) => x.dataTested).length,
    withoutMagnitudeEvidence: p.filter((c) => !api.hasMagnitudeEvidence(c)).length,
    axisUnresolved: p.filter((c) => !c.axisChecked).length,
    entailedConsequence: p.filter((c) => c.consequence?.signal === 'entailed').length,
  };
}

async function run(ctx: CommandCtx): Promise<number> {
  const { args, api, out } = ctx;
  const { graph, label, source } = resolveGraph(api, args.flags);
  const isDerive = args.flags.has('derive');
  const requireEvaluated = args.flags.has('require-evaluated-substitution');
  const includeSubstitutions = requireEvaluated || args.flags.has('substitutions');
  if (isDerive && includeSubstitutions) {
    throw new UsageError('upt discover: --derive cannot be combined with --substitutions or --require-evaluated-substitution.');
  }
  const opts = {
    ...parseDiscoveryOpts(api, args.flags),
    ...(includeSubstitutions ? { includeSubstitutions: true } : {}),
  };
  const anchor = groundTruthAnchor(api, opts);
  const scopedRelations = isDerive ? [] : api.scopedRelations(graph);
  const ranked = api.rankDiscoveries(graph, opts);
  const withConsequence: readonly FullyAnnotatedCandidate[] =
    api.annotateConsequences(api.annotateAdjudications(ranked));
  const showAdjudicated = args.flags.has('show-adjudicated');
  const requireFalsifier = args.flags.has('require-falsifier');
  const untested = (r: FullyAnnotatedCandidate) =>
    api.describeReadiness(r, r.consequence?.signal).falsifiers.survived.length === 0;
  const passesEvidenceFilters = (r: FullyAnnotatedCandidate) =>
    (!requireFalsifier || !untested(r)) && (!requireEvaluated || substitutionSummary(r).evaluated > 0);
  const proposals = isDerive
    ? derivedWithEvidence(api, withConsequence.filter((r) => api.isPromisingTier(r.verdict) && passesEvidenceFilters(r)))
    : [];

  if (args.flags.has('json')) {
    const result = isDerive ? proposals : withConsequence
      .filter((c) => !api.isPromisingTier(c.verdict) || passesEvidenceFilters(c))
      .map((c) => ({
        ...c,
        ...(includeSubstitutions ? { substitutionSummary: substitutionSummary(c) } : {}),
        grounding: api.describeGrounding(c, c.consequence?.signal),
        readiness: api.describeReadiness(c, c.consequence?.signal),
      }));
    const envelope = {
      command: 'discover',
      source,
      anchor: { groundTruth: anchor },
      options: { ...opts, ...(requireFalsifier ? { requireFalsifier } : {}), ...(requireEvaluated ? { requireEvaluatedSubstitution: true } : {}) },
      epistemics: isDerive ? DERIVE_EPISTEMICS : EPISTEMICS,
      result,
      ...(scopedRelations.length > 0 ? { scopedRelations } : {}),
      ...(requireFalsifier && !isDerive ? { encodedFalsifiers: encodedFalsifiers(api) } : {}),
      ...(isDerive
        ? {}
        : {
            readiness: {
              promising: readinessOf(api, withConsequence, 'promising'),
              promisingUnchecked: readinessOf(api, withConsequence, 'promising-unchecked'),
            },
            adjudicationSummary: summarizeAdjudications(withConsequence),
          }),
    };
    emitJson(envelope, ctx.write);
    return 0;
  }

  if (Object.keys(opts).length) {
    const bits: string[] = [];
    if (includeSubstitutions) bits.push('substitutions');
    if (opts.maxOrdersOfMagnitude !== undefined) bits.push(`max-orders=${opts.maxOrdersOfMagnitude}`);
    if (opts.groundTruth) {
      bits.push(`anchor={${Object.entries(opts.groundTruth).map(([k, v]) => `${k}=${v}`).join(', ')}}`);
    }
    out(`  [discovery options: ${bits.join('; ')}]`);
  }

  if (isDerive) {
    deriveReport(api, proposals, label, groundTruthLine(anchor), out);
    return 0;
  }

  const by = (v: string) => withConsequence.filter((r) => r.verdict === v);
  // Q1: within each PROMISING tier, spend the physicist's first minute on consequence-bearing
  // rows before inconclusive coincidences. The magnitude evidence is the tier itself.
  const consRank = (s: ConsequenceSignal | undefined): number =>
    s === 'entailed' ? 0 : s === 'novel-consequence' ? 1 : 2;
  const tierRows = (verdict: VettedCandidate['verdict']) =>
    [...by(verdict)].sort((a, b) => {
      const ca = consRank(a.consequence?.signal);
      const cb = consRank(b.consequence?.signal);
      if (ca !== cb) return ca - cb;
      return b.score - a.score || a.a.localeCompare(b.a) || a.b.localeCompare(b.b);
    });
  const tiers = TIERS.map((t) => ({ ...t, rows: tierRows(t.verdict), readiness: readinessOf(api, withConsequence, t.verdict) }));
  const [promising, unchecked] = tiers;
  const inert = by('inert');
  const contra = by('contradictory');
  const clash = by('magnitude-clash');
  const axisClash = by('axis-clash');
  out(`\nDiscovery — link candidates VETTED through the inference suite  [source: ${label}]`);
  out(`  ${groundTruthLine(anchor)}`);
  out('⚠ a REVIEW SURFACE: `promising` means "worth a physicist\'s minute", not "true".');
  out('  Each candidate hypothesises an identification a≡b and tests its consequences.\n');
  // The two tiers are two counts, never one sum (AGENTS law 4).
  out(
    `  funnel:  ${withConsequence.length} candidates  →  ${promising!.rows.length} promising  ` +
      `·  ${unchecked!.rows.length} promising, magnitude unchecked  ` +
      `·  ${inert.length} inert  ·  ${clash.length} magnitude-clash  ` +
      `·  ${contra.length} contradictory (numerically falsified)  ·  ${axisClash.length} axis-clash`
  );
  for (const t of tiers) {
    const rd = t.readiness;
    out(
      `  readiness of the ${rd.count} ${t.label}: ${rd.mechanismTested} mechanism-tested · ` +
        `${rd.dataTested} data-tested · ${rd.withoutMagnitudeEvidence} without magnitude evidence · ` +
        `${rd.axisUnresolved} with axis unresolved · ${rd.entailedConsequence} with an entailed consequence`,
    );
  }
  out('  promising ≠ evidence: promotion to a bridge needs a mechanism and a falsifiable prediction.\n');
  if (requireEvaluated) {
    out('  --require-evaluated-substitution: only promising rows with an evaluated downstream scenario are listed.\n');
  }
  if (requireFalsifier) {
    out(
      `  --require-falsifier: ` +
        tiers.map((t) => `${t.rows.filter(untested).length} of the ${t.rows.length} ${t.label}`).join(' and ') +
        ' hidden — no independent falsifier ran and survived (connectivity alone is not evidence)\n',
    );
    const encoded = encodedFalsifiers(api);
    out(`  encoded falsifiers already on the records (${encoded.length}; these are not discovery rows):`);
    for (const line of encoded) out(`    ${line}`);
    out('');
  }
  const printRow = (r: FullyAnnotatedCandidate): void => {
    out(`    ${(r.a + ' ≟ ' + r.b).padEnd(52)} [${r.dim}]  score ${r.score}`);
    out(`        unlocks: ${r.unlocksFromAnchor.join(', ') || '—'}`);
    if (r.consequence) {
      out(`        [consequence: ${r.consequence.signal}]`);
    }
    const g = api.describeGrounding(r, r.consequence?.signal);
    out(
      `        [grounding — passed: ${g.passed.join(', ') || '—'}` +
        ` · gaps: ${g.gaps.join(', ') || '—'} · ceiling: no mechanism/data test]`,
    );
    if (includeSubstitutions) {
      const counts = substitutionSummary(r);
      out(`        [downstream scenarios: ${counts.evaluated} evaluated · ${counts.refused} refused · ${counts.abstained} abstained]`);
    }
    for (const check of r.substitutions ?? []) out(`        ${formatSubstitution(check)}`);
    const rd = api.describeReadiness(r, r.consequence?.signal);
    const f = rd.falsifiers;
    out(
      `        [readiness — structure: ${rd.structure.mergesComponents ? 'merges components' : 'no merge'}, ` +
        `unlocks ${rd.structure.unlocks} · kind: ${rd.kind} · independent falsifiers survived: ` +
        `${f.survived.join(', ') || 'none'}${f.abstained.length ? ` (abstained: ${f.abstained.join(', ')})` : ''}` +
        ' · mechanism: none · data: none]',
    );
    const needs = [
      ...(rd.needs.magnitudeFor.length ? [`needs a representative magnitude for: ${rd.needs.magnitudeFor.join(', ')}`] : []),
      ...rd.needs.regimeFor.map((u) => `needs a stated ${u.axis} regime for: ${u.endpoints.join(', ')}`),
      ...(rd.needs.derivableConsequence ? ['needs a consequence that re-derives a known law'] : []),
    ];
    out(`        [to make it testable — premise: ${rd.needs.premise}${needs.map((n) => ` · ${n}`).join('')}]`);
    out(`        [observation: ${rd.observation}]`);
    if (r.adjudication) {
      out(`        [adjudicated: ${r.adjudication.verdict} — ${r.adjudication.grounds}]`);
    }
  };
  for (const t of tiers) {
    if (t !== promising) out('');
    if (t.rows.length === 0) {
      out(
        t === promising
          ? '  no candidate is `promising` (with magnitude evidence) from the anchor above.'
          : '  no candidate is `promising, magnitude unchecked` from the anchor above.',
      );
      continue;
    }
    out(`  ${t.heading}`);
    for (const r of t.rows) {
      if (r.adjudication && foldsOut(r.adjudication.verdict) && !showAdjudicated) continue;
      if (!passesEvidenceFilters(r)) continue;
      printRow(r);
    }
    if (t.rows.some((r) => r.adjudication)) {
      out(adjudicationSummaryLine(t.rows, t.rows.length, t.label));
    }
  }
  if (clash.length) {
    out(
      `\n  MAGNITUDE-CLASH (representative values differ by > N orders — a falsifier; p is the falsifier's strength ` +
        `at the values' stated σ, 2Φ(−orders/√(σa²+σb²)), not a credibility score):`,
    );
    for (const r of clash) {
      // Where each magnitude came from when it was not the sourced table: the quantity's own
      // equation (not anchor-derived), or the anchor.
      const bases = [
        ...((r.magnitudeDerived ?? []).length > 0 ? [`${r.magnitudeDerived!.join(', ')} from its own equation`] : []),
        ...(r.magnitudeUsedAnchor ? ['anchor-derived'] : []),
      ];
      const basis = bases.length > 0 ? `  (${bases.join('; ')})` : '';
      // A p that underflows a double is not zero: it is below the smallest normal double.
      const p = r.magnitudeP;
      const strength =
        p === undefined || p === null ? '' : p === 0 ? ', p < 1e-300' : `, p = ${api.formatQuantity(p, 3)}`;
      // A magnitude estimate is a statistic: three digits, marked approximate.
      out(`    ${(r.a + ' ≟ ' + r.b).padEnd(52)} ~${api.formatQuantity(r.ordersApart!, 3)} orders apart${strength}${basis}`);
    }
  }
  const subsumed = inert.filter((r) => r.subsuming);
  if (subsumed.length) {
    out(`\n  SUBSUMING (generic ≟ specialization — tautological, barred from promising):`);
    for (const r of subsumed) {
      out(`    ${(r.a + ' ≟ ' + r.b).padEnd(52)} [${r.dim}]`);
    }
  }
  if (contra.length) {
    out(`\n  CONTRADICTORY (the identification falsifies itself numerically):`);
    for (const r of contra) {
      out(`    ${(r.a + ' ≟ ' + r.b).padEnd(52)} disagreeing node(s): ${r.inconsistentNodes.join(', ')}`);
    }
  }
  if (axisClash.length) {
    out(`\n  AXIS-CLASH (stated scale/force labels differ: a regime-label prior, not a physical test):`);
    for (const r of axisClash) {
      out(`    ${(r.a + ' ≟ ' + r.b).padEnd(52)} ${r.axisClashes.join('; ')}`);
    }
  }
  if (scopedRelations.length > 0) {
    out('\n  SCOPED RELATIONS (entailed by the named equations):');
    for (const relation of scopedRelations) {
      out(`    ${relation.a} / ${relation.b} = ${relation.ratio}; equal when ${relation.equalityWhen}`);
    }
  }
  out(
    '\n  (magnitude gate abstains where a representative value is unknown, and such a row is at most ' +
      "'promising, magnitude unchecked'; weak priors on dimension.)",
  );
  out(`  (inspect one candidate: upt ground --source=${source} <a> <b>, with the same --anchor/--max-orders)`);
  return 0;
}

/**
 * The `upt discover` command vets each quantity identification a≡b against the inference suite.
 * The command ranks each identification as promising (magnitude checked or unchecked), inert or contradictory.
 */
export const command: Command = {
  name: 'discover',
  aliases: ['discovery'],
  flags: FLAGS,
  help: commandHelp(HELP, FLAGS),
  summary: 'Vet quantity identifications and rank them promising (two tiers: magnitude checked or unchecked), inert, or contradictory.',
  example: 'upt discover --source=canonical',
  group: 'discovery',
  run,
};

registerCommand(command);
