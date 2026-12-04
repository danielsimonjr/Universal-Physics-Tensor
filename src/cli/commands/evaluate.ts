/**
 * `upt evaluate <be-NN | case-id> key=value …` — numerically evaluate a closed-form /
 * spacetime bridge (the registered evaluators) via its registered evaluator. Closes the gap
 * where `upt explain <be-NN>` redirected to a "evaluated directly" capability that
 * did not exist. With no bridge id, lists the evaluable bridges + their inputs.
 * `upt evaluate case-<id> …` runs an applied case (`src/cases/`).
 */
import type { FlagSpec } from '../args.js';
import { registerCommand, type Command, type CommandCtx } from '../command.js';
import { commandHelp, JSON_FLAG } from '../flag-help.js';
import { emitJson, emitJsonError } from '../output.js';
import { primaryUnitLabel } from '../expr-print.js';
import { splitAssignments } from '../bindings.js';
import { realFlag } from '../numeric-flag.js';
import { UsageError } from '../errors.js';
import { CliError } from '../errors.js';
import type { AppliedCase, CaseResult, EvaluatorParameter, PropagatedOutput } from '../../cli-api.js';
import { closedFormRangeLabel } from '../closed-form-range.js';

const FLAGS: FlagSpec[] = [
  {
    name: '--sigma',
    valueStyle: 'either',
    repeatable: true,
    description: 'One input uncertainty as key=u, in the input\'s unit. A temperature uncertainty in degC or degF is a difference.',
  },
  {
    name: '--corr',
    valueStyle: 'either',
    repeatable: true,
    description: 'A pairwise correlation as a,b=rho, used with --sigma.',
  },
  JSON_FLAG,
];

const HELP = `upt evaluate <be-NN | case-id> key=value[unit] ...
        Numerically evaluate a closed-form / spacetime bridge (${closedFormRangeLabel()}),
        or an applied case: a whole measurement problem with its parent and
        scalar equations, observable, conditions, regime checks and a route
        to a measurement comparison. A case whose regime check fails prints
        its outputs as NOT QUALIFIED and exits 3.
        e.g.  upt evaluate case-resistor-noise T_K=300 R_ohm=1kohm
              R_in_ohm=1Mohm C_in_F=20pF f_lo_Hz=0 f_hi_Hz=10kHz t_avg_s=10
        Every input is declared: its unit, its meaning, and for a length what
        it measures (a radius, a separation, a semi-major axis). A value may
        carry a unit (d_m=1um, R_ohm=1kohm, T_yr=88d, M_kg=1Msun) or an
        expression of constants and units (M_kg=1*M_sun, v=0.6*c); it is
        converted into the declared unit only when the dimensions agree, and a
        bare number is in the declared unit. The same reader accepts --sigma. An absolute temperature in degC
        adds 273.15 K, and one in degF is (degF − 32) × 5/9 + 273.15. A difference slot
        (temperature-change, dT) and a --sigma take the interval, with no offset.
        An undeclared key exits 1 instead of being ignored. A declared
        alternate (major_axis_m for a_m) is converted exactly and said so.
        e.g.  upt evaluate be-63 mu_e=2   → Chandrasekhar mass ≈ 2.896e30 kg (≈ 1.456 M_⊙
              with M_⊙ = 1.989e30 kg; ideal degenerate gas, with m_u)
              upt evaluate be-55 C=1      → quantum Hall σ_xy = e²/h in siemens (R_H = 1/σ_xy = h/e²,
                                            the von Klitzing constant)
        With no bridge id, lists the evaluable bridges and their declared inputs.
        --sigma key=u (repeatable) gives an input's standard uncertainty;
        --corr a,b=rho its correlation. Propagated to first order (GUM law,
        domain-aware finite-difference sensitivities), with a curvature check per input
        that flags where the linearization is unreliable. An input without
        --sigma is treated as exact. Not included: the evaluator's numerical
        error and model discrepancy (whether the bridge applies).
        e.g.  upt evaluate be-58 T_K=300 R_ohm=1000 --sigma T_K=3 --sigma R_ohm=10
        An input outside a relation's validity domain is refused and the message
        names the condition (a weak-field formula inside 10 Schwarzschild radii,
        a negative temperature). A relation's recorded caveat, and the note of a
        registered constant it names, print beside the value.`;

/**
 * An input-contract error (absent, unknown, non-number, non-finite or twice-given
 * input) as the CLI reports it: a bad value (exit 1) under the one `upt evaluate:`
 * prefix. Its message already names the id.
 */
function inputErrorOrSelf(api: CommandCtx['api'], e: unknown): unknown {
  return api.isInputContractError(e) ? new CliError(`upt evaluate: ${e.message}`) : e;
}

/**
 * What `run` threw, as the CLI reports it. An input error, a domain failure, a carrier-sign
 * failure and a closed form that is not finite at the inputs are each a bad value: exit 1
 * (documented contract), under the one `upt evaluate:` prefix, with the bridge or case named.
 */
function evaluationFailure(api: CommandCtx['api'], e: unknown, label: string): unknown {
  if (api.isInputContractError(e)) return inputErrorOrSelf(api, e);
  if (e instanceof api.FormulaError) return new CliError(`upt evaluate: ${label}: ${e.message}`);
  if (e instanceof Error) return new CliError(`upt evaluate: ${e.message}`);
  return e;
}

/** Unit and geometry trouble is a bad value (exit 1); a missing `=` is a usage error (exit 2); a key twice is refused. */
function resolveInputs(api: CommandCtx['api'], label: string, spec: ContractedInputs, args: readonly string[]) {
  splitAssignments('evaluate', args, 'key=value (e.g. mu_e=2)');
  try {
    return api.resolveEvaluatorInputs(spec.parameters, args, label, spec.contract);
  } catch (e) {
    if (e instanceof api.UnitError || e instanceof api.SynonymDisagreementError) {
      throw new CliError(`upt evaluate: ${label}: ${e.message}`);
    }
    throw inputErrorOrSelf(api, e);
  }
}

/** `d_m [m] plate separation d (geometry: separation) — the gap …` */
function describeParameter(p: EvaluatorParameter): string {
  const extras = [
    ...(p.geometry === undefined ? [] : [`geometry: ${p.geometry}`]),
    ...(p.sign === 'positive' ? ['> 0'] : p.sign === 'nonnegative' ? ['≥ 0'] : []),
    ...(p.temperature === undefined ? [] : ['an absolute temperature; degC adds 273.15; degF is (degF − 32)×5/9 + 273.15']),
    ...(p.defaultValue !== undefined ? [`default: ${p.defaultValue}`] : p.optional === true ? ['optional'] : []),
  ];
  const alts = (p.alternates ?? []).map((a) => `or give ${a.key}, ${a.meaning}`);
  return (
    `${p.key} [${p.unit || 'dimensionless'}] ${p.quantity} ${p.symbol}${extras.length > 0 ? ` (${extras.join('; ')})` : ''} — ${p.meaning}` +
    (alts.length > 0 ? `; ${alts.join('; ')}` : '')
  );
}

/** The parameters of an evaluator or a case, and the spelling table that binds them. */
interface ContractedInputs {
  readonly parameters: readonly EvaluatorParameter[];
  readonly contract: Parameters<CommandCtx['api']['slotForSpelling']>[0];
}

/**
 * The parameter a `--sigma` spelling names, through the contract the inputs use
 * (`slotForSpelling`): the key, a declared alternate (`diameter_m` for `a_m`, whose σ is
 * scaled by the alternate's `toKey`), or a synonym of a spelling. `undefined` when the
 * spelling names no parameter.
 */
function sigmaSlot(
  api: CommandCtx['api'],
  spec: ContractedInputs,
  given: string,
): { key: string; unit: string; factor: number } | undefined {
  const found = api.slotForSpelling(spec.contract, given);
  const p = found === undefined ? undefined : spec.parameters.find((candidate) => candidate.key === found.slot.key);
  return p === undefined ? undefined : { key: p.key, unit: p.unit, factor: found!.factor };
}

function parseUncertainty(
  api: CommandCtx['api'],
  spec: ContractedInputs,
  sigmaArgs: readonly string[],
  corrArgs: readonly string[],
  inputs: Readonly<Record<string, number>>,
): { sigma: Record<string, number>; corr: Map<string, number> } {
  const sigma: Record<string, number> = {};
  splitAssignments('evaluate --sigma', sigmaArgs, 'key=u');
  for (const a of sigmaArgs) {
    const m = /^([^=]+)=(.+)$/.exec(a);
    const given = m?.[1];
    // The same spellings the inputs take: the key, a declared alternate, or a synonym.
    const slot = given === undefined ? undefined : sigmaSlot(api, spec, given);
    const key = slot?.key;
    if (m !== null && (key === undefined || !(key in inputs))) {
      throw new CliError(`upt evaluate: --sigma '${given}' is not one of the inputs given (${Object.keys(inputs).join(', ')})`);
    }
    // A σ is a difference: a σ in degC takes no 273.15 offset. The value is read
    // by the same binding reader as the input, so an energy on a kelvin slot is k_B T.
    // A σ given under an alternate is scaled by the alternate's factor (a diameter's σ is twice the radius's).
    let u = NaN;
    if (m !== null && slot !== undefined) {
      try {
        u = api.readNamedBinding(given!, m[2]!, { reading: 'difference', declaredUnit: slot.unit }).value * slot.factor;
      } catch (e) {
        if (!(e instanceof api.UnitError)) throw e;
        if (!(e instanceof api.BindingNumberError)) throw new CliError(`upt evaluate: --sigma '${a}': ${e.message}`);
      }
    }
    if (m === null || key === undefined || !Number.isFinite(u) || u < 0) {
      throw new CliError(`upt evaluate: --sigma '${a}' is not key=<finite u ≥ 0>`);
    }
    // Two spellings of one input (`T_K`, `temperature`) are one key here.
    if (key in sigma) throw new CliError(`upt evaluate --sigma: '${key}' is given twice ('${a}'); give one value per name`);
    sigma[key] = u;
  }
  const corr = new Map<string, number>();
  for (const a of corrArgs) {
    const m = /^([^,=]+),([^,=]+)=(.+)$/.exec(a);
    // The grammar first (a malformed rho is usage, exit 2), the range after (a bad value, exit 1).
    const rho = m === null ? NaN : realFlag('evaluate', '--corr rho', m[3]!);
    if (m === null || !Number.isFinite(rho) || Math.abs(rho) > 1) throw new CliError(`upt evaluate: --corr '${a}' is not a,b=<rho in [-1, 1]>`);
    const [x, y] = [m[1]!, m[2]!];
    if (x === y) throw new CliError(`upt evaluate: --corr '${a}' correlates an input with itself`);
    for (const k of [x, y]) {
      if (!(k in sigma)) throw new CliError(`upt evaluate: --corr names '${k}', which has no --sigma`);
    }
    corr.set(`${x},${y}`, rho);
  }
  if (!api.correlationIsPositiveSemidefinite(Object.keys(sigma), corr)) {
    throw new CliError('upt evaluate: the --corr values are not a valid correlation matrix (not positive semidefinite)');
  }
  return { sigma, corr };
}

const NOT_INCLUDED = "the evaluator's numerical error; model discrepancy (whether the bridge applies at all)";

const CASE_NOT_INCLUDED =
  "the case's numerical error; model discrepancy beyond the regime checks; the regime checks are evaluated at the given inputs, not at ±u";

interface Uncertainty {
  readonly block: Record<string, unknown>;
  readonly propagated: Record<string, PropagatedOutput>;
  readonly exactInputs: string[];
  readonly notIncluded: string;
}

function uncertaintyOf(
  ctx: CommandCtx,
  spec: ContractedInputs,
  inputs: Readonly<Record<string, number>>,
  f: (inputs: Record<string, number>) => Record<string, unknown>,
  notIncluded: string,
): Uncertainty | null {
  const sigmaArgs = ctx.args.flags.get('sigma') ?? [];
  const corrArgs = ctx.args.flags.get('corr') ?? [];
  if (sigmaArgs.length === 0 && corrArgs.length > 0) throw new CliError('upt evaluate: --corr needs --sigma for both inputs');
  if (sigmaArgs.length === 0) return null;
  const { sigma, corr } = parseUncertainty(ctx.api, spec, sigmaArgs, corrArgs, inputs);
  const propagated = ctx.api.propagateEvaluatorUncertainty(f, inputs, sigma, corr);
  const exactInputs = Object.keys(inputs).filter((k) => !(k in sigma));
  return {
    block: {
      method: 'first-order propagation (GUM law), domain-aware finite-difference sensitivities, curvature check at ±u per input',
      sigma,
      correlations: Object.fromEntries(corr),
      outputs: propagated,
      exactInputs,
      notIncluded,
    },
    propagated,
    exactInputs,
    notIncluded,
  };
}

/** The one number formatter, as every command reads it: through `ctx.api`. */
type Fmt = CommandCtx['api']['formatExact'];

/**
 * The value is echoed exactly; σ, the relative %, a sensitivity, a contribution and the
 * curvature ratio are statistics (the sensitivity is a finite difference whose trailing
 * digits are noise), so they print at three significant digits.
 */
function printUncertainty(api: CommandCtx['api'], out: CommandCtx['out'], u: Uncertainty): void {
  const g = (x: number | null): string => (x === null ? 'unavailable' : api.formatQuantity(x, 3));
  out('  uncertainty (first-order, GUM law; a sensitivity is not an uncertainty, the contribution is c·u):');
  for (const [name, p] of Object.entries(u.propagated)) {
    out(`    ${name} = ${api.formatExact(p.value)} ± ${g(p.u)} (1σ${p.relative === null ? '' : `; relative ${g(p.relative * 100)}%`})`);
    for (const [k, c] of Object.entries(p.contributions)) {
      out(
        `      from ${k}: c = ${g(c.sensitivity)}, c·u = ${g(c.contribution)}` +
          (c.curvatureRatio === null ? '' : `, curvature/linear at ±u = ${g(c.curvatureRatio)}`) +
          (c.note === undefined ? '' : ` — ${c.note}`),
      );
    }
    if (p.unreliable.length > 0) {
      out(`      LINEARIZATION UNRELIABLE for ${p.unreliable.join(', ')}: the first-order σ above does not describe what ±u does to it`);
    }
  }
  const corr = Object.entries((u.block as { correlations: Record<string, number> }).correlations);
  out(`    correlations: ${corr.length === 0 ? 'none given (inputs independent)' : corr.map(([k, r]) => `${k} = ${r}`).join(', ')}`);
  if (u.exactInputs.length > 0) out(`    treated as exact (no --sigma): ${u.exactInputs.join(', ')} — a choice, not a measurement`);
  out(`    not included: ${u.notIncluded}`);
}

type Resolved = ReturnType<typeof resolveInputs>['resolved'];

const conversionsOf = (resolved: Resolved) =>
  resolved
    .filter((r) => r.note !== undefined)
    .map((r) => ({ key: r.key, given: r.given, value: r.value, unit: r.unit, ...(r.via === undefined ? {} : { via: r.via }), note: r.note }));

function printInputs(fmt: Fmt, out: CommandCtx['out'], parameters: readonly EvaluatorParameter[], inputs: Readonly<Record<string, number>>, resolved: Resolved): void {
  out('  inputs: ' + Object.entries(inputs).map(([k, v]) => `${k}=${fmt(v)}`).join(', '));
  for (const p of parameters) {
    const r = resolved.find((x) => x.key === p.key);
    out(`    ${describeParameter(p)}${r?.note === undefined ? '' : `\n      converted: ${r.note}`}`);
  }
}

/** A null output has two causes: an optional input it needs is absent, or its premise fails. Name the one that applies. */
const nullCause = (needs: readonly string[] | undefined, inputs: Readonly<Record<string, number>>): string => {
  const absent = (needs ?? []).filter((k) => !(k in inputs));
  return absent.length > 0 ? `needs optional input ${absent.join(', ')}` : 'its premise fails at these inputs';
};

const withUnit = (fmt: Fmt, v: number | null, o: AppliedCase['outputs'][number], inputs: Readonly<Record<string, number>>): string =>
  v === null ? `undefined here: ${nullCause(o.needs, inputs)}` : `${fmt(v)}${o.unit === '' ? '' : ` ${o.unit}`}`;

/** A case's parameters with the contract `runAppliedCase` checks them against. */
function caseInputs(api: CommandCtx['api'], c: AppliedCase): ContractedInputs {
  const contract = api.CASE_CONTRACTS.get(c.id);
  if (contract === undefined) throw new CliError(`upt evaluate: no contract for case '${c.id}'`);
  return { parameters: c.parameters, contract };
}

/** A violated regime check is a check that ran and failed: exit 3. */
async function runCase(ctx: CommandCtx, c: AppliedCase, rest: readonly string[]): Promise<number> {
  const { args, api, out } = ctx;
  const { inputs, resolved } = resolveInputs(api, c.id, caseInputs(api, c), rest);
  let result: CaseResult;
  try {
    result = api.runAppliedCase(c.id, inputs);
  } catch (e) {
    throw evaluationFailure(api, e, c.id);
  }
  const u = uncertaintyOf(ctx, caseInputs(api, c), inputs, (i) => ({ ...api.runAppliedCase(c.id, i).outputs }), CASE_NOT_INCLUDED);
  const failed = result.checks.filter((k) => !k.holds).map((k) => k.id);
  const code = failed.length === 0 ? 0 : 3;
  const regimeLine = c.regimeAt?.(inputs, result.outputs) ?? '';

  if (args.flags.has('json')) {
    emitJson(
      {
        command: 'evaluate',
        result: {
          caseId: c.id,
          title: c.title,
          qualified: failed.length === 0,
          failedChecks: failed,
          inputs,
          parameters: c.parameters,
          conversions: conversionsOf(resolved),
          governing: c.governing,
          observable: c.observable,
          outputs: c.outputs.map((o) => ({ ...o, value: result.outputs[o.key] ?? null })),
          checks: result.checks,
          ...(c.comparison === undefined ? {} : { comparison: c.comparison }),
          conditions: c.conditions,
          unchecked: result.unchecked,
          notIncluded: c.notIncluded,
          measurement: c.measurement,
          links: c.links,
          ...(regimeLine === '' ? {} : { regimeAt: regimeLine }),
          ...(u === null ? {} : { uncertainty: u.block }),
        },
      },
      ctx.write,
    );
    return code;
  }

  out(`\n● ${c.id}  ${c.title}`);
  out('  parent equations (what the scalar result simplifies; not evaluated as the answer):');
  for (const e of c.governing.parent) out(`    ${e}`);
  out('  scalar simplification evaluated:');
  for (const e of c.governing.scalar) out(`    ${e}`);
  out(`  kept and dropped: ${c.governing.distinction}`);
  printInputs(api.formatExact, out, c.parameters, inputs, resolved);
  out('  conditions (boundary, initial, equilibrium):');
  for (const s of c.conditions) out(`    - ${s}`);
  out('  outputs:');
  for (const o of c.outputs) out(`    ${o.key} = ${withUnit(api.formatExact, result.outputs[o.key] ?? null, o, inputs)} — ${o.meaning}`);
  const obs = c.outputs.find((o) => o.key === c.observable)!;
  out(`  observable: ${obs.key} = ${withUnit(api.formatExact, result.outputs[obs.key] ?? null, obs, inputs)}`);
  out('  regime checks (at the given inputs):');
  if (regimeLine !== '') out(`  regime coordinates: ${regimeLine}`);
  for (const k of result.checks) {
    out(`    ${k.holds ? 'holds   ' : 'VIOLATED'}  ${k.id}: ${k.quantity} = ${api.formatExact(k.value)} ${k.op} ${k.bound} — ${k.premise} (${k.threshold})`);
  }
  if (c.comparison !== undefined) {
    const d = result.outputs[c.comparison.deviationKey] ?? null;
    out(
      `  comparison (reported beside the checks, not one of them): ${c.comparison.valueKey} / ${c.comparison.referenceKey} − 1 = ` +
        `${d === null ? 'undefined here' : api.formatExact(d)} — against ${c.comparison.reference}; ${c.comparison.method}`,
    );
  }
  if (result.unchecked.length > 0) {
    out('  stated, not checked:');
    for (const s of result.unchecked) out(`    - ${s}`);
  }
  out(
    failed.length === 0
      ? '  QUALIFIED: every regime check holds at these inputs.'
      : `  NOT QUALIFIED: ${failed.join(', ')} violated — the outputs above are outside the stated regime and are not a ` +
          'qualified prediction at these inputs.',
  );
  if (u !== null) printUncertainty(api, out, u);
  out('  not included in the model:');
  for (const s of c.notIncluded) out(`    - ${s}`);
  out('  compare with a measurement:');
  for (const s of c.measurement) out(`    - ${s}`);
  out('  rests on:');
  for (const l of c.links) out(`    ${l.id} — ${l.role}`);
  return code;
}

/**
 * `--json` answers a refusal in the envelope too (`emitJsonError`), with the exit code the
 * refusal stands for; the text mode reports it on stderr as every command does. A defect
 * (neither error class) propagates either way.
 */
async function run(ctx: CommandCtx): Promise<number> {
  try {
    return await evaluate(ctx);
  } catch (e) {
    if (ctx.args.flags.has('json') && (e instanceof UsageError || e instanceof CliError)) {
      return emitJsonError('evaluate', e, ctx.write);
    }
    throw e;
  }
}

async function evaluate(ctx: CommandCtx): Promise<number> {
  const { args, api, out } = ctx;
  const [target, ...rest] = args.positionals;

  if (!target) {
    const specs = [...api.BRIDGE_EVALUATORS.values()];
    const cases = [...api.APPLIED_CASES.values()];
    if (args.flags.has('json')) {
      emitJson(
        {
          command: 'evaluate',
          result: [
            ...specs.map((s) => ({ bridgeId: s.bridgeId, name: s.name, inputKeys: s.inputKeys, parameters: s.parameters })),
            ...cases.map((c) => ({ caseId: c.id, name: c.title, inputKeys: c.parameters.map((p) => p.key), parameters: c.parameters })),
          ],
        },
        ctx.write,
      );
      return 0;
    }
    out('\nEvaluable bridges  (upt evaluate <be-NN> key=value[unit] ...)');
    for (const s of specs) {
      out(`  be-${s.bridgeId}  ${s.name}`);
      for (const p of s.parameters) out(`      ${describeParameter(p)}`);
    }
    out('\nApplied cases  (upt evaluate <case-id> key=value[unit] ...; a violated regime check exits 3)');
    for (const c of cases) {
      out(`  ${c.id}  ${c.title}`);
      for (const p of c.parameters) out(`      ${describeParameter(p)}`);
      out(`      e.g. upt evaluate ${c.id} ${c.examples.valid.args.join(' ')}`);
    }
    out('\n  A value may carry a unit (d_m=1um, T_K=25degC, R_ohm=1kohm); a bare number is in the declared unit.');
    return 0;
  }

  const appliedCase = api.APPLIED_CASES.get(target.toLowerCase());
  if (appliedCase !== undefined) return runCase(ctx, appliedCase, rest);

  let id: number;
  try {
    id = api.parseBridgeId(target);
  } catch {
    throw new UsageError(
      `upt evaluate: '${target}' is not a bridge id (be-<id>) or a case (${[...api.APPLIED_CASES.keys()].join(', ')}). See \`upt help\`.`,
    );
  }
  let found: ReturnType<typeof api.resolveEvaluable>;
  try {
    found = api.resolveEvaluable(id);
  } catch {
    throw new CliError(`upt evaluate: ${api.missingEvaluatorMessage(id)}`);
  }
  if (found.evaluator === undefined) {
    throw new CliError(`upt evaluate: ${api.missingEvaluatorMessage(id)}`);
  }
  const spec = found.evaluator;
  const confidence = found.edge?.confidence ?? api.BRIDGE_EQUATIONS.find((entry) => entry.id === id)?.status;
  const key = api.catalogEdgeKey(spec.bridgeId);
  const relation = api.evaluatorRelation(spec);
  const { inputs, resolved } = resolveInputs(api, key, spec, rest);

  // The one evaluation, the library's result builder: `run` checks the inputs (missing, unknown,
  // type) before the domain, and the result carries the output's name, unit, meaning and extras.
  let evaluation: ReturnType<typeof api.evaluateResolved>;
  try {
    evaluation = api.evaluateResolved(found, inputs, 'all');
  } catch (e) {
    const failure = evaluationFailure(api, e, key);
    if (failure instanceof CliError && relation?.notice !== undefined && e instanceof api.DomainViolationError) {
      throw new CliError(`${failure.message} ${relation.notice.text}`);
    }
    throw failure;
  }

  const u = uncertaintyOf(ctx, spec, inputs, (i) => spec.run(i), NOT_INCLUDED);
  const notices = relation === undefined ? [] : api.relationNotices(relation);

  // The text label is the quantity's declared `displayUnit` (`V^2/Hz`), else one coherent named
  // SI unit, else the base form. The JSON is the library result itself, whose `unit` is the base
  // form `parseUnit` reads back.
  const label = evaluation.kind === 'unset' ? undefined : primaryUnitLabel(api, evaluation.name, evaluation.dimension);
  const unused = api.unusedInputKeys(spec).filter((key) => spec.inputKeys.includes(key));
  if (args.flags.has('json')) {
    emitJson(
      {
        command: 'evaluate',
        result: {
          bridgeId: id,
          ...(confidence === undefined ? {} : { confidence }),
          inputs,
          parameters: spec.parameters,
          conversions: conversionsOf(resolved),
          output: evaluation,
          ...(unused.length === 0 ? {} : { unusedInputs: unused }),
          ...(notices.length === 0 ? {} : { notices }),
          ...(u === null ? {} : { uncertainty: u.block }),
        },
      },
      ctx.write,
    );
    return 0;
  }
  out(`\n● be-${id}  ${spec.name}${confidence === undefined ? '' : ` [${confidence}]`}`);
  printInputs(api.formatExact, out, spec.parameters, inputs, resolved);
  if (evaluation.kind === 'unset') {
    out(`  value is unset: ${evaluation.formula} is not finite at these inputs (a dropped factor or a singularity)`);
  } else {
    out(`  ${evaluation.name} [${label}] = ${api.formatExact(evaluation.value)} — ${evaluation.meaning}`);
    for (const extra of evaluation.extras) out(`  ${extra.name} [${extra.unit}] = ${api.formatExact(extra.value)} — ${extra.meaning}`);
  }
  for (const key of unused) {
    out(`  note: ${key} is required and does not enter the value; the closed form does not use it, so changing it changes nothing`);
  }
  for (const notice of notices) out(`  ${notice}`);
  if (u !== null) printUncertainty(api, out, u);
  return 0;
}

/**
 * The `upt evaluate` command evaluates a closed-form bridge or an applied case, with units on every input.
 * A case whose regime check fails prints its outputs as NOT QUALIFIED and exits 3.
 */
export const command: Command = {
  name: 'evaluate',
  aliases: [],
  positionals: { max: Infinity },
  flags: FLAGS,
  help: commandHelp(HELP, FLAGS),
  summary: 'Evaluate a closed-form bridge or an applied case, with units on every input.',
  example: 'upt evaluate be-63 mu_e=2',
  group: 'evaluate',
  run,
};

registerCommand(command);
