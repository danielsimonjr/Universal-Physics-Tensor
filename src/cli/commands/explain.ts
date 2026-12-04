/**
 * `upt explain` — explain how the graph determines a quantity: the
 * identifiability verdict, recovered value, derivation chains, and whether
 * the inputs are dimensionally sufficient. Transposed verbatim from
 * bin/upt.mjs's `explain()` + `parseKnown()` (lines 183-235), plus
 * `--source` (the old CLI's module-level `GRAPH` was always the catalog
 * graph) and `--json`.
 *
 * `parseKnown`'s two-mode positional contract (bare names XOR name=value,
 * never mixed) and its malformed-input rejections are pinned by
 * `tests/cli/upt-explain-inputs.test.ts` against the old bin — ported here
 * unchanged, with `process.exit(2)` sites converted to `UsageError` (same
 * message text; `main.ts`'s catch maps it to exit 2).
 */
import { primaryUnitLabel } from '../expr-print.js';
import type { FlagSpec } from '../args.js';
import { registerCommand, type Command, type CommandCtx } from '../command.js';
import { commandHelp, JSON_FLAG, sourceFlag } from '../flag-help.js';
import { resolveGraph } from '../graphs.js';
import { emitJson } from '../output.js';
import { splitAssignments } from '../bindings.js';
import { UsageError, CliError } from '../errors.js';
import { searchNameWords } from '../search-index.js';

/** The exact SI dimension, as the barrel's `dimensionsEqual` takes it. */
type QuantityDimension = Parameters<CommandCtx['api']['dimensionsEqual']>[0];

/** How many `upt search` hits a NOT COVERED answer lists before "… and N more". */
const SEARCH_HITS_SHOWN = 5;

const FLAGS: FlagSpec[] = [
  sourceFlag('catalog', 'Which graph to read: catalog, canonical, or both.'),
  JSON_FLAG,
];

/** The input form of `upt explain`. HELP and the usage line both read it. */
const INPUT_FORM = 'upt explain <quantity> [name=value | name] ...';

const HELP = `${INPUT_FORM}
            [--source=catalog|canonical|both] [--json]
        Explain how the graph determines a quantity: the identifiability
        verdict, recovered value, derivation chains, and whether the inputs
        are dimensionally sufficient. A name that is not a quantity of the
        graph is reported NOT COVERED, with a one-edit name and what \`upt search\`
        finds for its words, and exits 1. A shared token such as \`length\` is
        not a near name. An evaluate key (\`I_W_per_m2\`, \`B_T\`, \`T_K\`, \`g_00\`)
        is the graph quantity that edge records. A name that does not resolve
        exits 1. --source picks the graph (default
        catalog); the result names the source it used.
        --source=both also prints the other quantity name when a canonical
        equation restates a catalog bridge under a different name, and says
        whether the two recovered values agree.
        A value is a number, a unit (mass=1Msun) or a constant expression
        (mass=1*M_sun). A bare number is already in the quantity's unit.
        T, temperature, temp, and T_K are kelvin: an energy on that name is
        k_B T, using boltzmann-constant, k_B, or kB when one of those is
        bound, and any other dimension is an error.
        A tagged quantity converts into that unit (GeV, bit, nat, J/K).
        magnetic-field and magnetic-flux-density are one vacuum B: a value
        given under either name is available under the other. The same
        number under both spellings is one input. Two different numbers
        are an error, and no frequency is recovered.
        e.g.  upt explain hawking-temperature mass=1.989e30`;

/**
 * The quantity dimension the graph carries for a resolved input name.
 * `inputNames` and `aliases` are the same lookups `rebind` uses, so a name the
 * rebind accepts is checked, and a name outside the graph (a dimensionless
 * group such as `gamma`) has no dimension and is not checked here.
 */
interface BindingDimensions {
  readonly inputNames: ReadonlySet<string>;
  readonly aliases: ReadonlyMap<string, string>;
  readonly dims: ReadonlyMap<string, QuantityDimension>;
}

/**
 * Two modes, never mixed: bare names (structural analysis) OR name=value
 * (adds value recovery). Malformed inputs are rejected with a `UsageError`
 * rather than silently coerced — `mass=abc`→dropped, `mass=`→0,
 * `mass=1e500`→∞, and a bare name alongside a valued one were all silent
 * wrong-physics footguns.
 */
function parseKnown(
  api: CommandCtx['api'],
  args: readonly string[],
  dimensions: BindingDimensions,
): { known: string[] | Record<string, number>; notes: string[] } {
  const valued = args.filter((a) => a.includes('='));
  if (valued.length === 0) return { known: args.length === 0 ? {} : [...args], notes: [] }; // names mode

  if (valued.length !== args.length) {
    const bare = args.filter((a) => !a.includes('=')).join(', ');
    throw new UsageError(
      `upt: cannot mix bare names (${bare}) with name=value inputs. `
        + 'Use all names (structural) or all name=value (with recovery). See `upt help`.'
    );
  }

  const assignments = splitAssignments('explain', args).map((a) => ({ name: a.name, raw: a.raw, assignment: a.token }));
  const siblings = assignments.map((a) => ({ name: a.name, raw: a.raw }));
  const values: Record<string, number> = {};
  const notes: string[] = [];
  for (const a of assignments) {
    let read: ReturnType<CommandCtx['api']['readNamedBinding']>;
    try {
      read = api.readNamedBinding(a.name, a.raw, { siblings });
    } catch (e) {
      if (e instanceof api.SynonymDisagreementError) throw new CliError(`upt explain: ${e.message}`);
      if (e instanceof api.TemperatureBindingError) {
        throw new CliError(`upt explain: '${a.assignment}' is not a temperature. ${e.message}`);
      }
      // A bad value is exit 1, as on eval and evaluate; a missing `=` was refused as usage above.
      throw new CliError(`upt explain: '${a.assignment}' is not a finite number or a known unit. ${(e as Error).message}`);
    }
    if (a.raw === '' || !Number.isFinite(read.value)) {
      throw new CliError(`upt explain: '${a.assignment}' is not a finite number. Expected ${a.name}=<number or unit>.`);
    }
    values[a.name] = read.value;
    // A dimensioned value must be the quantity's dimension (issues #542, #537):
    // `nu=500nm` used to keep the 5e-7 scale and drop the length, so a metre
    // was read as a hertz. A bare number is already in the quantity's unit.
    // The message is the same sentence `bindingInUnit` gives `upt evaluate`,
    // with the quantity's own dimension where evaluate states a declared unit.
    const resolved = api.resolveQuantityName(a.name, dimensions.inputNames, dimensions.aliases);
    const quantityDim = resolved === null ? api.constantRecord(a.name)?.dim : dimensions.dims.get(resolved);
    if (read.dimensioned && quantityDim !== undefined && !api.dimensionsEqual(read.dimension, quantityDim)) {
      throw new CliError(
        `upt explain: '${a.assignment}': '${a.raw.trim()}' is ${api.format(read.dimension)}, ` +
          `but this input is ${api.format(quantityDim)} (${resolved ?? a.name})`,
      );
    }
    // Unit-convention notes were already on the binding and explain did not
    // print them. The temperature reading adds a note; the reader returns that
    // one on its own field.
    if (read.temperatureNote !== undefined && !notes.includes(read.temperatureNote)) notes.push(read.temperatureNote);
  }
  return { known: values, notes };
}

/**
 * A bridge id (`be-NN`) is a graph EDGE, not a quantity NODE — `explain`
 * derives quantities, so it can never resolve a bridge id and would emit a bare
 * "no derivation path". Recognise a catalog bridge id and redirect helpfully,
 * tailored by grounding tier (closed-form evaluator vs graph-computable,
 * data-confronted or not). Returns `null` for non-bridge targets (fall through
 * to the normal graph explain).
 */
function bridgeRedirect(
  api: CommandCtx['api'],
  target: string,
): { id: number; tier: string; hasGraphEdge: boolean; hasDataConfrontation: boolean; hint: string } | null {
  const id = api.catalogIdNumber(target);
  if (id === undefined) return null;
  const b = api.auditCoverage().bridges.find((x) => x.id === id);
  if (!b) return null;

  let hint = `${target} is a bridge equation (a relation between quantities), not a graph quantity — \`explain\` derives quantities from the composition graph.`;
  hint += b.hasGraphEdge
    ? ` Its quantities appear in \`upt map\`; explain one of them to see its derivations.`
    : ` It is a closed-form evaluator bridge (no composition-graph edge), evaluated directly rather than through the graph.`;
  hint += b.hasDataConfrontation
    ? ` See \`upt confront ${target}\` for its real-data confrontation.`
    : ` It has no committed data confrontation (see \`upt coverage\`).`;
  return {
    id,
    tier: b.tier,
    hasGraphEdge: b.hasGraphEdge,
    hasDataConfrontation: b.hasDataConfrontation,
    hint,
  };
}

/** A canonical equation and the catalog bridge it restates, when those two target names differ. */
function restatementPartner(
  api: CommandCtx['api'],
  target: string,
): { name: string; canonicalId: string; bridgeId: number } | null {
  const norm = (s: string): string => api.foldName(s).toLowerCase();
  const want = norm(target);
  for (const eq of api.CANONICAL_EQUATIONS) {
    if (eq.restatesBridge === undefined) continue;
    const bridgeId = Number(eq.restatesBridge);
    if (!Number.isInteger(bridgeId)) continue;
    const catalog = api.CATALOG_GRAPH.find((e) => e.beId === bridgeId);
    if (catalog === undefined) continue;
    const canonName = eq.dimensional.target.name;
    const catName = catalog.target.name;
    if (norm(canonName) === norm(catName)) continue;
    if (norm(canonName) === want) return { name: catName, canonicalId: eq.id, bridgeId };
    if (norm(catName) === want) return { name: canonName, canonicalId: eq.id, bridgeId };
  }
  return null;
}

function printExplanation(
  api: CommandCtx['api'],
  out: CommandCtx['out'],
  target: string,
  label: string,
  x: ReturnType<CommandCtx['api']['explainQuantity']>,
  inputNote: string | undefined,
  unit: string | undefined,
  notes: readonly string[],
): void {
  out(`\n● ${target}  [source: ${label}]`);
  const displayUnit = unit === undefined || unit === '1' ? '' : ` ${unit}`;
  const confidence = x.confidence === undefined ? '' : ` [${x.confidence}]`;
  out(`  ${x.summary.replace(/((?:Recovered|Bound) value: [^ ]+)\./, (_whole, value: string) => `${value}${displayUnit}${confidence}.`)}`);
  for (const note of notes) out(`  ${note}`);
  if (x.identifiability.verdict === 'under-determined' && x.known.length === 0 && inputNote) {
    out(`  ${inputNote}`);
  }
  if (x.derivations.length) {
    out('  derivations:');
    for (const d of x.derivations) {
      const val = d.value === undefined ? '' : d.bound === undefined
        ? ` = ${api.formatQuantity(d.value)}${displayUnit}`
        : ` — ${d.bound} bound: ${api.formatQuantity(d.value)}${displayUnit}`;
      const chain =
        d.leafInputs.join(',') !== d.sources.join(',') ? `  [from leaves: ${d.leafInputs.join(', ')}]` : '';
      const grade = d.confidence === undefined ? '' : ` [${d.confidence}]`;
      out(`    - ${d.edge} (${d.label})${val}${grade}${chain}`);
      if (d.route !== undefined && d.route.length > 1) {
        out('        route: ' + d.route.map((step) => step.kind === 'edge'
          ? `${step.id} [${step.confidence}]`
          : `${step.from} → ${step.to} [identification, ${step.confidence}]`).join(' >> '));
      }
      const convention = api.CANONICAL_EQUATIONS.find((entry) => entry.id === d.edge)?.conventionNote;
      if (convention !== undefined && d.value !== undefined) out(`        ${convention}`);
      if (d.dimensionalForm && d.bound === undefined) out(`        ${d.dimensionalForm.formula}`);
    }
  }
  if (x.blockingFrontier.length) {
    out(`  inputs on a path to it: ${x.blockingFrontier.join(', ')}`);
  }
}

/** Relative agreement of two recovered values. Absent when either value is missing. */
function valuesAgree(a: number | undefined, b: number | undefined): boolean | undefined {
  if (a === undefined || b === undefined || !Number.isFinite(a) || !Number.isFinite(b)) return undefined;
  const scale = Math.max(Math.abs(a), Math.abs(b));
  if (scale === 0) return a === b;
  return Math.abs(a - b) / scale <= 1e-6;
}

function rebind(
  api: CommandCtx['api'],
  known: string[] | Record<string, number>,
  aliases: ReadonlyMap<string, string>,
  graphNames: ReadonlySet<string>,
  notes: string[],
): string[] | Record<string, number> {
  const rewrite = (key: string): string => {
    const hit = api.resolveQuantityName(key, graphNames, aliases);
    if (hit === null) {
      throw new CliError(
        `upt explain: '${key}' did not resolve to a quantity. ` +
          'A failed lookup is not a derivation, and this command does not exit 0.',
      );
    }
    return hit;
  };
  if (Array.isArray(known)) return known.map(rewrite);
  const out: Record<string, number> = {};
  for (const [key, value] of Object.entries(known)) {
    if (api.resolveQuantityName(key, graphNames, aliases) === null) {
      // A constant is not a graph quantity: the equation already uses the
      // registered value, so a stated value is checked, never bound.
      let constant: ReturnType<typeof api.constantAgreement>;
      try {
        constant = api.constantAgreement(key, value);
      } catch (e) {
        if (e instanceof api.ConstantDisagreementError) throw new CliError(`upt explain: ${e.message}`);
        throw e;
      }
      if (constant !== null) {
        if (constant.value !== value) {
          notes.push(`Entered ${key} = ${value} SI. Used registered ${constant.name} = ${constant.value} SI (agreement: ${100 * constant.tolerance}% relative tolerance).`);
        }
        continue;
      }
    }
    const name = rewrite(key);
    if (Object.hasOwn(out, name) && out[name] !== value) {
      throw new CliError(`upt explain: '${name}' is given twice.`);
    }
    out[name] = value;
  }
  return out;
}

async function run(ctx: CommandCtx): Promise<number> {
  const { args, api, out } = ctx;

  const [target, ...rest] = args.positionals;
  if (!target) {
    throw new UsageError('upt explain needs a quantity name. See `upt help`.');
  }

  // A bridge id is an edge, not a quantity — redirect before touching the graph.
  const redirect = bridgeRedirect(api, target);
  if (redirect) {
    // A bridge id names a CATALOG bridge whatever --source says; say so rather than print a source it did not use.
    if (args.flags.has('json')) {
      emitJson({ command: 'explain', source: 'catalog', result: { kind: 'bridge-redirect', ...redirect } }, ctx.write);
      return 0;
    }
    out(`\n● ${target}  [source: catalog bridge registry; a bridge id names a catalog bridge whatever --source says]`);
    out(`  ${redirect.hint}`);
    return 0;
  }

  const quantityNames = (edges: ReturnType<typeof resolveGraph>['graph']) =>
    new Set(edges.flatMap((edge) => [edge.target.name, ...edge.sources.map((quantity) => quantity.name)]));
  let selected = resolveGraph(api, args.flags);
  let names = quantityNames(selected.graph);
  let resolvedTarget = api.resolveQuantityName(target, names);
  // Prefer an exact canonical match to a catalog spelling suggestion. An explicit
  // source is a restriction and applies to the target as well as the derivation.
  if (resolvedTarget === null && !args.flags.has('source')) {
    const canonical = resolveGraph(api, new Map([['source', ['canonical']]]));
    const canonicalNames = quantityNames(canonical.graph);
    const canonicalTarget = api.resolveQuantityName(target, canonicalNames);
    if (canonicalTarget !== null) {
      selected = canonical;
      names = canonicalNames;
      resolvedTarget = canonicalTarget;
    }
  }
  const { graph, label, source } = selected;
  // A dimensionless group the equation multiplies (sound-speed's gamma) is an
  // optional input, not a graph node. It resolves as a binding and not as a target.
  const inputNames = new Set(names);
  const edgeIds = new Set(graph.map((e) => e.id));
  for (const group of api.CANONICAL_GROUP_PREFACTORS) {
    if (edgeIds.has(group.id)) inputNames.add(group.group);
  }
  if (resolvedTarget === null) {
    const near = api.nearQuantityNames(target, names);
    // A single token one edit from exactly one quantity is that quantity.
    // A hyphenated miss stays a suggestion: `hawkng-temperature` exits 1.
    if (!/[-_\s]/.test(target) && near.length === 1) {
      resolvedTarget = near[0]!;
    }
  }
  if (resolvedTarget === null) {
    const near = api.nearQuantityNames(target, names);
    // Audit I5: a law or model name (`schrodinger-equation`) is not a quantity; name what
    // `upt search` finds for its words. A shared token is not a near name.
    const found = searchNameWords(api, target);
    const shown = found?.matches.slice(0, SEARCH_HITS_SHOWN) ?? [];
    const searchLine =
      found === null
        ? ''
        : `\n  \`upt search ${found.words.join(' ')}\` finds ${found.matches.length}:` +
          shown.map((m) => `\n    ${m.entry.id} (${m.entry.kind.replace('-', ' ')}) — ${m.entry.command}`).join('') +
          (found.matches.length > shown.length ? `\n    … and ${found.matches.length - shown.length} more` : '');
    throw new CliError(
      `upt explain: '${target}' is not a quantity in the ${source} graph: NOT COVERED.` +
        (near.length > 0
          ? ` did you mean: ${near.join(', ')}?`
          : ' `upt canonical` and `upt map` list the vocabulary.') +
        searchLine,
    );
  }
  const aliases = api.aliasesForTarget(graph, resolvedTarget);
  // The dimension of each graph quantity, from the nodes the edges already
  // carry (projected from `data/quantities.json`): the check
  // `parseKnown` makes for a dimensioned binding, in the terms this graph uses.
  const dims = new Map<string, QuantityDimension>();
  for (const e of graph) {
    dims.set(e.target.name, e.target.dim);
    for (const s of e.sources) dims.set(s.name, s.dim);
  }
  const parsed = parseKnown(api, rest, { inputNames, aliases, dims });
  for (const note of parsed.notes) ctx.err(note);
  if (!Array.isArray(parsed.known)) {
    try {
      api.assertSynonymAgreement(parsed.known);
    } catch (e) {
      if (e instanceof api.SynonymDisagreementError) throw new CliError(`upt explain: ${e.message}`);
      throw e;
    }
  }
  const substitutions: string[] = [];
  const rebound = rebind(api, parsed.known, aliases, inputNames, substitutions);
  // Only the CLI sees the raw arguments, so only the CLI states why the bound set is empty.
  const inputNote =
    rest.length === 0
      ? `give inputs in the form: ${INPUT_FORM}`
      : Object.keys(rebound).length === 0
        ? 'every input names a registered constant: each value is checked against the registered value, and a constant is not a graph input.'
        : undefined;
  const known = api.shareSynonyms(rebound, names);
  let x;
  try {
    x = api.explainQuantity(graph, resolvedTarget, known);
  } catch (e) {
    if (e instanceof api.CarrierSignError || e instanceof api.SynonymDisagreementError) {
      throw new CliError(`upt explain: ${e.message}`);
    }
    throw e;
  }
  // Every route refused the point (a validity domain, opposite carrier signs, a formula with
  // no finite value there) and no value recovered: the inputs are a bad value, exit 1, the
  // code `upt evaluate` gives the same failure. A refusal beside a recovered value from
  // another route stays in the report, and an unset coefficient is not a bad value: it is
  // the edge's own state, reported as "no recovered number" (exit 0).
  const refusals = x.refusals ?? [];
  if (x.recoveredValue === undefined && refusals.length > 0 && refusals.every((r) => r.kind !== 'coefficient-unset')) {
    throw new CliError(`upt explain: ${refusals.map((r) => r.reason).join('; ')}`);
  }
  const partner = source === 'both' ? restatementPartner(api, resolvedTarget) : null;
  const partnerKnown = partner !== null && names.has(partner.name);
  const partnerExplanation = partnerKnown ? api.explainQuantity(graph, partner!.name, known) : undefined;
  const reportedUnit = (name: string, explanation: typeof x): string | undefined => {
    const dim = dims.get(name);
    return dim === undefined || explanation.recoveredValue === undefined
      ? undefined : (api.quantityConventionUnit(name) ?? primaryUnitLabel(api, name, dim));
  };
  const unit = reportedUnit(resolvedTarget, x);
  const partnerUnit = partnerExplanation === undefined || partner === null ? undefined : reportedUnit(partner.name, partnerExplanation);
  const evidence = { ...x, ...(unit === undefined ? {} : { unit }), ...(substitutions.length === 0 ? {} : { constantSubstitutions: substitutions }) };
  const agree = valuesAgree(x.recoveredValue, partnerExplanation?.recoveredValue);

  if (args.flags.has('json')) {
    emitJson(
      {
        command: 'explain',
        source,
        result:
          partner !== null && partnerExplanation !== undefined
            ? {
                ...evidence,
                restatement: {
                  canonicalId: partner.canonicalId,
                  bridgeId: partner.bridgeId,
                  otherName: partner.name,
                  valuesAgree: agree,
                  explanation: { ...partnerExplanation, ...(partnerUnit === undefined ? {} : { unit: partnerUnit }) },
                },
              }
            : evidence,
      },
      ctx.write,
    );
    return 0;
  }

  printExplanation(api, out, target, label, x, inputNote, unit, substitutions);
  if (partner !== null && partnerExplanation !== undefined) {
    // The note explains the invocation, not the quantity: print it once, under the first block.
    printExplanation(api, out, partner.name, label, partnerExplanation, undefined, partnerUnit, []);
    const who = `${partner.canonicalId} restates be-${partner.bridgeId}`;
    if (agree === true) {
      out(`  ${resolvedTarget} and ${partner.name} are one restatement (${who}). Values agree.`);
    } else if (agree === false) {
      const ratio = x.recoveredValue! / partnerExplanation.recoveredValue!;
      out(
        `  ${resolvedTarget} and ${partner.name} are one restatement (${who}). ` +
          `Values DISAGREE: ${resolvedTarget} / ${partner.name} = ${api.formatQuantity(ratio)}.`,
      );
    } else {
      out(`  ${resolvedTarget} and ${partner.name} are one restatement (${who}).`);
    }
  }
  return 0;
}

/**
 * The `upt explain` command shows how the graph determines a quantity.
 * A name that is not a quantity of the graph is reported NOT COVERED, and the command exits 1.
 */
export const command: Command = {
  name: 'explain',
  aliases: [],
  positionals: { max: Infinity },
  flags: FLAGS,
  help: commandHelp(HELP, FLAGS),
  summary: 'Show how the graph determines a quantity, or say that it does not cover that name.',
  example: 'upt explain hawking-temperature mass=1Msun',
  group: 'explore',
  run,
};

registerCommand(command);
