/**
 * `upt eval` — evaluate the caller's own scalar formula (safe — arithmetic
 * only). Transposed verbatim from bin/upt.mjs's `evalCmd()` (lines
 * 290-310), plus `--json`. `--debug`/`--json` are now declared flags
 * (parsed by `args.ts`), so the positionals `evalCmd` used to filter
 * `--debug` out of by hand are already clean — the `expr`/`name=value`
 * positional-parsing contract is otherwise unchanged.
 */
import { shellQuote, type FlagSpec } from '../args.js';
import { registerCommand, type Command, type CommandCtx } from '../command.js';
import { commandHelp, JSON_FLAG } from '../flag-help.js';
import { emitJson } from '../output.js';
import { CliError, UsageError } from '../errors.js';
import { formulaParserLabel } from '../version.js';
import { FormulaUsageError } from '../euler-guard.js';
import { splitAssignments } from '../bindings.js';
import { compactFormulaUnit } from '../expr-print.js';
import type { UnitMode } from '../../dimensional/natural-units.js';
import type { Dimension } from '../../dimensional/types.js';

const FLAGS: FlagSpec[] = [
  { name: '--debug', valueStyle: 'none', description: 'Print the formula parser name and version on stderr.' },
  JSON_FLAG,
  {
    name: '--show-parser',
    valueStyle: 'none',
    description: 'Print mathts. With no formula, that is the whole output and the exit code is 0.',
  },
  { name: '--natural', valueStyle: 'none', description: 'Set ħ = c = 1 (and h = 2π) when reading values.' },
  { name: '--geometrized', valueStyle: 'none', description: 'Set ħ = c = G = 1 when reading values.' },
];

/**
 * Read `name=value` bindings. A missing `=` is a usage error (exit 2) and a
 * name given twice is refused (exit 1), by the one splitter every command uses.
 * A value that is not a finite number or a known unit is a bad value
 * (exit 1), the same code `upt evaluate` uses. A value is a number, a
 * unit (`1Msun`), or an expression of constants and units (`0.6*c`, `pi/2`).
 * `T`, `temperature`, `temp`, and `T_K` speak kelvin. An energy on that
 * name is `k_B T`, using the explicit `k_B` when there is one.
 */
function parseScope(
  api: CommandCtx['api'],
  args: readonly string[],
  mode: UnitMode,
): { scope: Record<string, number>; notes: string[]; dims: Record<string, Dimension> } {
  const scope: Record<string, number> = {};
  const dims: Record<string, Dimension> = {};
  const notes: string[] = [];
  const assignments = splitAssignments('eval', args).map((a) => ({ name: a.name, raw: a.raw, assignment: a.token }));
  const siblings = assignments.map((a) => ({ name: a.name, raw: a.raw }));
  for (const a of assignments) {
    try {
      const read = api.readNamedBinding(a.name, a.raw, { mode, siblings });
      scope[a.name] = read.value;
      if (read.dimensioned) dims[a.name] = read.dimension;
      for (const note of read.notes) if (!notes.includes(note)) notes.push(note);
    } catch (e) {
      if (e instanceof api.SynonymDisagreementError) throw new CliError(`upt eval: ${e.message}`);
      const msg = e instanceof api.UnitError ? e.message : (e as Error).message;
      throw new CliError(`upt eval: '${a.assignment}' is not a finite number or a known unit. ${msg}`);
    }
  }
  try {
    const expanded = api.expandSynonymValues(scope);
    // A spelling copied from a bound name reads the same dimension.
    for (const name of Object.keys(dims)) {
      for (const member of Object.keys(api.expandSynonymValues({ [name]: 0 }))) dims[member] ??= dims[name]!;
    }
    return { scope: expanded, notes, dims };
  } catch (e) {
    if (e instanceof api.SynonymDisagreementError) throw new CliError(`upt eval: ${e.message}`);
    throw e;
  }
}

const HELP = `upt eval "<formula>" name=value ...
        Evaluate YOUR OWN scalar formula (safe — arithmetic only). Knows the
        constants pi and tau and the functions sqrt, cbrt, exp, ln, log
        (natural, = ln), log10, log2, abs, sin, cos, tan, asin, acos, atan,
        sinh, cosh, tanh, pow, atan2. log is the NATURAL logarithm: use log10
        or log2 for base 10 or 2. A bare e is the elementary charge (the
        CODATA value). E is energy: the binding is its own argument, \`upt eval E E=1eV\`. Euler's number is
        exp(x), for example exp(1), never a bare e and never the name euler.
        e_charge is the same charge: a binding of either spelling fans out
        to the other, a formula that writes both names is twice that charge,
        and two spellings that disagree are refused.
        An explicit e=<number> replaces the CODATA value. CODATA
        names are filled in when you omit them: every registered constant
        (G, c, hbar, h, k_B, e, ln2, epsilon_0, sigma_sb, b, GM_sun, Msun_iau)
        and the aliases e_charge, m_e, m_p, m_proton, N_A, F, eps0, mu0, mu_0, kB, M_sun.
        m_p and m_proton are the proton mass. N_A is the Avogadro constant.
        F is the Faraday constant, N_A times the elementary charge. A bare
        sigma is not the Stefan–Boltzmann constant; write sigma_sb. The tesla
        takes an SI prefix (12nT, 12uT); a bare T is still the tesla and Ts is
        still a terasecond. A value may be a
        number, a unit (M=1Msun, B=1T, x=1AU) or an expression of those
        constants and units (v=0.6*c, theta=pi/2). T, temperature, temp, and
        T_K are kelvin: an energy on that name is k_B T, and any other
        dimension is an error. A quantity such as 2mH is a binding value, not a
        formula: upt eval x x=2mH. A binding is read by the same MathTS
        parser as the formula, so write 2*pi; a bare e there is the elementary charge.
        --natural sets ħ = c = 1 (h = 2π); --geometrized also
        sets G = 1. --show-parser prints mathts and, with no
        formula, exits 0. With --json that answer is a JSON envelope.
        --debug prints the parser and its version to stderr.
        A value with a unit keeps its dimension. A formula that adds or
        compares unlike dimensions is refused (exit 1). A bare number has no
        dimension check. The value is converted to SI. When every bound name the
        formula uses has a unit, the SI unit of the result follows the value.
        Mixed bare and dimensioned inputs are evaluated with a warning when
        the dimension check is skipped. This command checks arithmetic and
        dimensions where available. Physical validity domains are checked by
        upt evaluate or upt explain for a registered relation.
        --natural and --geometrized show the value only.
        An unknown function fails and names a documented equivalent where one
        exists (lg → log10).
        e.g.  upt eval "hbar*c^3/(8*pi*G*M*k_B)" M=1.989e30
              (hbar, c, G and k_B are registered constants; M is bound)`;

function bindingCommand(formula: string, bindings: readonly string[]): string {
  return ['upt', 'eval', formula, ...bindings].map(shellQuote).join(' ');
}

/** Use the binding reader to check a suspected quantity before suggesting a rewrite. */
function unitBindingHint(api: CommandCtx['api'], expr: string, bindings: readonly string[]): string {
  try {
    const literal = api.readQuantityLiteral(expr);
    if (literal !== null && literal.unit !== '') {
      return ` '${expr}' reads as a quantity. A unit goes in a binding.\n  ${bindingCommand('x', [`x=${expr}`])}\n`;
    }
  } catch (error) {
    if (!(error instanceof api.UnitError)) throw error;
  }
  const quantity = /(?<![\p{L}\p{N}_.])(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?[ \t]*[\p{L}°µΩ]+/gu;
  for (const possible of expr.matchAll(quantity)) {
    const token = possible[0];
    try {
      const literal = api.readQuantityLiteral(token);
      if (literal === null || literal.unit === '') continue;
    } catch (error) {
      if (!(error instanceof api.UnitError)) throw error;
      continue;
    }
    let name = 'x';
    for (let index = 1; new RegExp(`\\b${name}\\b`).test(expr) || bindings.some((b) => b.startsWith(`${name}=`)); index++) {
      name = `x${index}`;
    }
    const start = possible.index;
    const formula = expr.slice(0, start) + name + expr.slice(start + token.length);
    return ` Units belong in bindings.\n  ${bindingCommand(formula, [`${name}=${token}`, ...bindings])}\n`;
  }
  return '';
}

async function run(ctx: CommandCtx): Promise<number> {
  const { args, api, out, err } = ctx;
  const debug = args.flags.has('debug');
  const isJson = args.flags.has('json');
  const positionals = args.positionals;
  const kind = await api.getFormulaParserKind();

  const expr = positionals[0];
  if (args.flags.has('show-parser') && !expr) {
    if (isJson) {
      emitJson({ command: 'eval', result: { parser: kind } }, ctx.write);
      return 0;
    }
    out(kind);
    return 0;
  }
  if (!expr) {
    throw new UsageError('upt eval needs a formula, e.g.  upt eval "a*b^2" a=2 b=3');
  }

  const parser = await api.getFormulaParser();
  if (debug) err(`[parser: ${formulaParserLabel(kind)}]`);

  let cf;
  try {
    cf = parser.parse(expr);
  } catch (e) {
    // The parser's message carries its own `parse error:` label.
    throw new FormulaUsageError((e as Error).message + unitBindingHint(api, expr, positionals.slice(1)), kind);
  }

  if (args.flags.has('geometrized') && args.flags.has('natural')) {
    throw new UsageError('upt eval: pick one unit mode: --natural (ħ = c = 1) or --geometrized (ħ = c = G = 1)');
  }
  const mode: UnitMode = args.flags.has('geometrized') ? 'geometrized' : args.flags.has('natural') ? 'natural' : 'si';
  // Loaded lazily: `eval-numbers.js` reaches the constant registry and the
  // MathTS function library, which `upt help` must not pay for (S3). Every
  // path that prints help returns before `run()` is called.
  const { codataScope } = await import('../eval-numbers.js');
  const parsed = parseScope(api, positionals.slice(1), mode);
  const scope = { ...codataScope(mode), ...parsed.scope };

  const missing = cf.variables.filter((v) => !(v in scope));
  if (missing.length) {
    const energyHint = missing.includes('E')
      ? ' E is energy. The binding is its own argument: upt eval E E=1eV.'
      : '';
    const literalHint = unitBindingHint(api, expr, positionals.slice(1));
    const unitNames = missing.filter((name) => api.unitRows().has(name));
    const unitHint = literalHint !== '' || unitNames.length === 0 ? '' :
      ` Units belong in bindings.\n  ${bindingCommand(expr, [
        ...unitNames.map((name) => `${name}=1${name}`), ...positionals.slice(1),
      ])}\n`;
    throw new FormulaUsageError(
      `missing values for: ${missing.join(', ')}   (free variables: ${cf.variables.join(', ') || 'none'}).${energyHint}${literalHint}${unitHint}`,
      kind,
    );
  }

  // A bare e is the CODATA charge. Subtracting it from a number is not
  // eccentricity, and the numeric result is indistinguishable from 1.
  // A caller who bound e chose a different quantity.
  if (!('e' in parsed.scope)) {
    const checked = api.builtinFormulaDimensionChecker().check(expr, {});
    if (!checked.ok && checked.elementaryChargeMixed === true) {
      throw new FormulaUsageError(checked.error!, kind);
    }
  }

  // A value with a unit keeps its dimension. Run the check only when every bound name the formula
  // uses has one: the checker gives `E` and `e` a default dimension, which a bare number must not take.
  // The dimension of the result, known only when the one check below ran and passed.
  let resultDim: Dimension | undefined;
  if (mode === 'si' && cf.variables.every((v) => v in parsed.dims || !(v in parsed.scope))) {
    const dims = { ...parsed.dims };
    for (const v of cf.variables) {
      if (v in dims) continue;
      const constant = api.constantRecord(v);
      if (constant !== undefined) dims[v] = constant.dim;
    }
    const homogeneous = api.builtinFormulaDimensionChecker().check(expr, dims);
    // The parser lists no `e` in cf.variables, so a bare e binding does not stop the check above.
    // A bare e is a caller's own quantity; an unbound e, or an e with a unit, is a charge.
    const bareE = 'e' in parsed.scope && !('e' in parsed.dims);
    const chargeMixed = homogeneous.elementaryChargeMixed === true && !bareE;
    if (homogeneous.ok && !bareE) resultDim = homogeneous.dim;
    if (!homogeneous.ok && (homogeneous.inhomogeneous === true || chargeMixed)) {
      throw new CliError(
        `upt eval: the formula is not dimensionally homogeneous: ${homogeneous.error?.replace(/\.$/, '')}. A value with a unit keeps its dimension.`,
      );
    }
  }

  const notes: string[] = [...parsed.notes];
  const evaluationNotes: string[] = [];
  const formulaNames = /(?<![\p{L}\p{N}_])e(?![\p{L}\p{N}_])/u.test(expr)
    ? [...new Set([...cf.variables, 'e'])] : cf.variables;
  const dimensioned = formulaNames.some((name) => {
    const dim = parsed.dims[name] ?? (name in parsed.scope ? undefined : api.constantRecord(name)?.dim);
    return dim !== undefined && Object.values(dim).some((power) => power !== 0);
  });
  if (mode === 'si' && dimensioned) {
    const bare = formulaNames.filter((name) => name in parsed.scope && !(name in parsed.dims));
    if (bare.length > 0) evaluationNotes.push(`warning: skipped the dimension check with bare bindings ${bare.join(', ')} mixed with dimensioned inputs.`);
    evaluationNotes.push('note: eval does not check physical validity domains. Use evaluate or explain for a registered relation.');
  }
  if (mode === 'si') for (const note of api.constantNotes(cf.variables)) notes.push(`note: ${note}`);
  for (const note of notes) err(note);

  // A non-finite result (`ln(-1)`, `1/0`) is a bad value at the point: exit 1, by class.
  // An unknown function or symbol is a malformed formula: exit 2.
  let value: number;
  try {
    value = cf.evaluate(scope);
  } catch (e) {
    if (e instanceof api.FormulaValueError) throw new CliError(`upt eval: ${e.message}`);
    throw new FormulaUsageError((e as Error).message, kind);
  }

  const label = resultDim === undefined ? '1' : compactFormulaUnit(api, resultDim);
  if (isJson) {
    notes.push(...evaluationNotes);
    emitJson(
      {
        command: 'eval',
        result: {
          value,
          ...(label === '1' ? {} : { unit: label }),
          ...(notes.length === 0 ? {} : { notes }), ...(mode === 'si' ? {} : { units: mode }),
        },
      },
      ctx.write,
    );
    return 0;
  }

  out(label === '1' ? String(value) : `${value} ${label}`);
  for (const note of evaluationNotes) err(note);
  return 0;
}

/**
 * The `upt eval` command evaluates the caller's own scalar formula with `name=value` bindings.
 * A bare `e` is the elementary charge.
 */
export const command: Command = {
  name: 'eval',
  aliases: ['calc'],
  positionals: { max: Infinity },
  flags: FLAGS,
  help: commandHelp(HELP, FLAGS),
  summary: 'Evaluate a scalar formula. A bare e is the elementary charge; Euler\'s number is exp(x).',
  example: 'upt eval "2*pi*sqrt(1/9.81)"',
  group: 'evaluate',
  run,
};

registerCommand(command);
