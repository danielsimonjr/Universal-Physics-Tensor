/**
 * `upt derive` — derive the caller's own equation's dimensional form, and
 * (with `--formula`) verify it and recover the dimensionless prefactor.
 * Transposed verbatim from bin/upt.mjs's `derive()` (lines 313-385, the
 * post-crash-fix body — `format(r.dim)`/`format(target.dim)` on the
 * dimension-check line), plus `--json`. `fmtMono` moves here with it; the
 * dimension equality is the library's `equals` (through `api.dimensionsEqual`).
 */
import type { FlagSpec } from '../args.js';
import { registerCommand, type Command, type CommandCtx } from '../command.js';
import { commandHelp, JSON_FLAG } from '../flag-help.js';
import { emitJson } from '../output.js';
import { EXIT_CHECK_FAILED, UsageError } from '../errors.js';
import { classifyDetermination } from '../determination.js';
import { formulaParserLabel } from '../version.js';
import { FormulaUsageError } from '../euler-guard.js';
import type { Dimension } from '../../dimensional/types.js';
import { NAMED_DIMENSIONS_HELP } from '../library-defaults.js';

/** The parser's symbol for a declared name. A hyphen is subtraction, so a
 *  declared `reduced-planck-constant` is the symbol `reduced_planck_constant`. */
const formulaSymbol = (name: string): string => name.replace(/-/g, '_');

/**
 * A hyphen that remains after declared names are rewritten is subtraction.
 * The undeclared-symbol error otherwise names only the first piece. The
 * checker says the symbol was undeclared on its own field, not in its text.
 */
function hyphenSubtractionNote(check: { readonly error?: string; readonly undeclaredSymbol?: string }, formula: string): string {
  const error = check.error ?? '';
  if (check.undeclaredSymbol === undefined) return error;
  if (!/[A-Za-z0-9_]-[A-Za-z0-9_]/.test(formula)) return error;
  return `${error}. A hyphen between names is subtraction. A name from a dimension argument is one symbol.`;
}

const FLAGS: FlagSpec[] = [
  {
    name: '--formula',
    valueStyle: 'either',
    description: 'Check EXPR against the declared dimensions and recover the dimensionless prefactor.',
  },
  { name: '--debug', valueStyle: 'none', description: 'Print the formula parser name and version on stderr.' },
  JSON_FLAG,
];

const HELP = `upt derive <target:dim> <var:dim> ... [--formula "<expr>"] [--debug]
        Derive YOUR OWN equation's dimensional form. <dim> is a named
        dimension (length, time, mass, velocity, ...), a constant (hbar, c,
        G, k_B, e — e here is the elementary charge's dimension), a named
        product/quotient (power/area, length*temperature),
        or explicit (L^3.M^-1.T^-2). Parentheses group a factor
        (power/(area*temperature^4)); mass/length^3 and M/L^3 work.
        The named dimensions are:
${NAMED_DIMENSIONS_HELP}.
        In --formula, a bare e is the elementary charge and E is energy.
        A name from a dimension argument is one symbol, hyphens included.
        A hyphen between other names is subtraction.
        Euler's number is exp(x), for example exp(1). The name euler is refused.
        With --formula, also verify it and
        recover the dimensionless prefactor. With --formula, the check uses
        only the declared variables that the formula contains. Each other
        declared variable is named. A target that is not a unique monomial
        of those variables exits 3. --debug prints the formula parser
        and its version to stderr.
        e.g.  upt derive period:time length:length gravity:acceleration \\
                       --formula "2*pi*sqrt(length/gravity)"`;

const fmtMono = (m: Readonly<Record<string, number>>): string =>
  Object.entries(m)
    .filter(([, e]) => Math.abs(e) > 1e-9)
    .map(([n, e]) => (e === 1 ? n : `${n}^${e}`))
    .join('·') || '(dimensionless)';

async function run(ctx: CommandCtx): Promise<number> {
  // Loaded lazily: `conventions.js` reaches the canonical registry and the
  // MathTS function library, which `upt help` must not pay for (S3). Every
  // path that prints help returns before `run()` is called.
  const { canonicalCheckFailed, conventionLines } = await import('../conventions.js');
  const { args, api, out, err } = ctx;
  const isJson = args.flags.has('json');
  const debug = args.flags.has('debug');
  const formulaFlag = args.flags.get('formula');
  const formula = formulaFlag ? formulaFlag[formulaFlag.length - 1] : undefined;

  const rest = args.positionals;
  if (rest.length < 1) {
    throw new UsageError(
      'upt derive needs a target spec, e.g.  upt derive period:time length:length gravity:acceleration'
    );
  }

  let specs: { name: string; dim: Dimension }[];
  try {
    specs = rest.map((a) => {
      const c = a.indexOf(':');
      if (c < 1) throw new Error(`'${a}' must be name:dimension (e.g. period:time)`);
      return { name: a.slice(0, c), dim: api.parseDimensionSpec(a.slice(c + 1)) };
    });
  } catch (e) {
    throw new UsageError('  ' + (e as Error).message);
  }

  const target = specs[0];
  const governing = specs.slice(1);
  // Without --formula the target is determined by every declared variable. With --formula it is
  // determined by the variables the formula uses (set below): the formula is the claim.
  let used = governing;
  let unused: typeof governing = [];
  let det = api.dimensionallyDetermines(target, governing);

  // Text is buffered and written only when the command reaches a result, so an
  // error (exit 1 or 2) leaves stdout empty, as every command's does; a result,
  // exit 0 or 3, prints the whole report. In --json mode text is suppressed.
  const lines: string[] = [];
  const textOut = isJson ? () => {} : (line: string) => void lines.push(line);
  const flush = (): void => {
    for (const line of lines) out(line);
  };

  let full: ReturnType<typeof api.buckinghamPi> | undefined;
  let formulaCheck: ReturnType<Awaited<ReturnType<typeof api.getFormulaDimensionChecker>>['check']> | undefined;
  // The recovered prefactor, and whether the formula has the monomial's input-dependence.
  // `mean` is kept only when it does: a prefactor of a formula that does not match is not a number.
  let mean: number | undefined;
  let matchesMonomial: boolean | undefined;
  let canonicalComparisons: ReturnType<typeof api.compareWithCanonical> | undefined;
  let catalogEdges: ReturnType<typeof api.matchingCatalogEdges> | undefined;
  // The formula's checks: dimension, monomial, canonical comparison. Any failure exits 3.
  let failed = false;

  const emitEnvelope = (): void => {
    emitJson(
      {
        command: 'derive',
        result: {
          determination: det,
          ...(unused.length > 0 ? { unusedVariables: unused.map((g) => g.name) } : {}),
          ...(full !== undefined ? { buckingham: full } : {}),
          ...(formulaCheck !== undefined ? { formulaCheck } : {}),
          ...(matchesMonomial === undefined ? {} : { matchesMonomial, prefactor: matchesMonomial ? mean! : null }),
          ...(canonicalComparisons !== undefined ? { canonicalComparisons } : {}),
          ...(catalogEdges !== undefined ? { catalogEdges } : {}),
        },
      },
      ctx.write
    );
  };

  textOut(`\n● ${target.name}  from {${governing.map((g) => g.name).join(', ')}}`);
  const reportDetermination = (): void => {
    if (unused.length > 0) {
      textOut(`  declared but not in the formula: ${unused.map((g) => g.name).join(', ')} — checked against {${used.map((g) => g.name).join(', ')}}`);
    }
    if (det.determined) {
      textOut(`  dimensionally determined up to a constant:  ${target.name} ∝ ${fmtMono(det.monomial!)}`);
    } else {
      full = api.buckinghamPi([target, ...used]);
      textOut(det.outsideGoverningSpan
        ? `  No determining monomial: ${det.reason}`
        : `  NOT a unique monomial: ${det.reason}`);
      if (debug) for (const group of full.piGroups) textOut(`     ${group.formula}`);
    }
  };
  if (!formula) reportDetermination();

  if (formula) {
    const parser = await api.getFormulaParser();
    if (debug) err(`  [parser: ${formulaParserLabel(await api.getFormulaParserKind())}]`);

    const checker = await api.getFormulaDimensionChecker();
    // The target is a declared name too: a hyphenated target name stays one symbol.
    const declared = new Set([target.name, ...governing.map((g) => g.name)]);
    const formulaSymbols = api.rewriteCatalogHyphens(formula, declared);
    // One parse. A parse error is thrown at the place it was always thrown, after the
    // dimension check, so every existing error keeps its order.
    let cf: ReturnType<typeof parser.parse> | undefined;
    let parseError: unknown;
    try {
      cf = parser.parse(formulaSymbols);
    } catch (e) {
      parseError = e;
    }
    // The formula defines the target, so the target is not one of its inputs. The
    // dimension checker applies the same rule below, for a formula this parser rejects.
    const targetSymbol = formulaSymbol(target.name);
    const targetInFormula = new UsageError(
      `upt derive: '${target.name}' is the target and cannot appear in its own formula`
        + (target.name.includes('-') ? '. For a subtraction, write the minus sign with spaces' : ''),
    );
    if (cf !== undefined && cf.variables.includes(targetSymbol)) throw targetInFormula;
    if (cf !== undefined) {
      const formulaVariables = new Set(cf.variables);
      // The evaluator provides elementary charge by default, but a declaration
      // explicitly supplies its dimension and scope value.
      if (api.formulaHasBareE(formulaSymbols)) formulaVariables.add('e');
      used = governing.filter((g) => formulaVariables.has(formulaSymbol(g.name)));
      unused = governing.filter((g) => !used.includes(g));
      if (unused.length > 0) det = api.dimensionallyDetermines(target, used);
    }
    reportDetermination();
    const dims = Object.fromEntries(governing.map((g) => [formulaSymbol(g.name), g.dim]));
    const r = checker.check(formulaSymbols, dims);
    formulaCheck = r;
    if (!r.ok) {
      failed = true;
      textOut(`  formula dimensional check: ✗ ${hyphenSubtractionNote(r, formula)}`);
      // An undeclared symbol is a malformed invocation on either branch: the caller
      // declares it as an argument. A registered constant is declared as itself (c:c).
      if (r.undeclaredSymbol !== undefined) {
        const sym = r.undeclaredSymbol;
        if (sym === targetSymbol) throw targetInFormula;
        const asConstant = api.CONSTANTS[sym] === undefined ? '' : ` ${sym}:${sym} for the registered constant, or`;
        // The checker's own sentence first (with the hyphen note when one remains in the
        // formula), then how to declare the symbol. The report above is not printed: an error
        // leaves stdout empty.
        throw new UsageError(`upt derive: ${hyphenSubtractionNote(r, formula)}. Declare it as an argument:${asConstant} ${sym}:<dimension>.`);
      }
    } else {
      const matches = api.dimensionsEqual(r.dim!, target.dim);
      if (!matches) failed = true;
      textOut(
        `  formula dimension: ${api.format(r.dim!)}`
          + (matches ? `  ✓ homogeneous, matches target` : `  ⚠ homogeneous but ≠ target ${api.format(target.dim)}`)
      );
    }

    if (cf === undefined) {
      // The parser's message carries its own `parse error:` label.
      throw new FormulaUsageError('upt derive: --formula: ' + (parseError as Error).message, await api.getFormulaParserKind());
    }
    // Dimensions cannot see a prefactor: compare with the canonical equation this
    // formula restates, when the registry holds one (persona finding L2). This
    // needs no unique monomial, so it runs on both branches below. A variable
    // named after a registered constant is that constant, as in `upt map --equation`.
    const isConstant = (g: { name: string; dim: Dimension }): boolean => {
      const c = api.CONSTANTS[g.name];
      return c !== undefined && api.dimensionsEqual(c.dim, g.dim);
    };
    const variables = governing.filter((g) => !isConstant(g));
    const compiled = cf;
    const dimensionsMatch = !failed;
    canonicalComparisons = r.ok ? api.compareWithCanonical(
      target.name,
      variables.map((g) => ({ name: g.name, dim: g.dim })),
      (values) =>
        compiled.evaluate(
          Object.fromEntries(
            governing.map((g) => [
              formulaSymbol(g.name),
              isConstant(g) ? api.CONSTANTS[g.name]!.value : values[api.foldName(g.name)]!,
            ]),
          ),
        ),
    ).filter((comparison) => dimensionsMatch || comparison.kind === 'form') : [];
    const relationSources = variables.map((g) => ({ name: g.name, dim: g.dim }));
    catalogEdges = api.matchingCatalogEdges(target.name, relationSources);
    const printComparisons = (): void => {
      // describeKnownRelation's first lines are one per comparison, in order (then the catalog
      // edges), so line i belongs to comparison i when i is below the comparison count.
      if (!dimensionsMatch) {
        textOut('  Canonical agreement requires a formula dimension matching the target.');
        if (canonicalComparisons!.length === 0) return;
      }
      api.describeKnownRelation(canonicalComparisons!, target.name, relationSources).forEach((line, i) => {
        textOut(`  ${line}`);
        // A form mismatch names which exponent differs (the log-design fit), beneath its line.
        const c = canonicalComparisons![i];
        if (c?.kind === 'form' && c.exponentDifference !== undefined) {
          textOut(`      ${api.describeExponentDifference(c.exponentDifference)}`);
        }
      });
      for (const line of conventionLines(canonicalComparisons!.map((c) => c.id))) textOut(`  ${line}`);
    };
    if (canonicalCheckFailed(canonicalComparisons)) failed = true;

    if (!dimensionsMatch) {
      matchesMonomial = false;
      printComparisons();
      if (isJson) emitEnvelope();
      else flush();
      return EXIT_CHECK_FAILED;
    }

    if (!det.determined) {
      textOut('  formula given, but with no unique monomial there is no single prefactor to recover.');
      printComparisons();
      if (isJson) emitEnvelope();
      else flush();
      return classifyDetermination({
        asked: true,
        agrees: canonicalComparisons.some((c) => c.kind === 'agrees'),
        checkFailed: failed,
        notUnique: true,
        unresolved: [],
      }).exit;
    }

    // Variable i takes (1.7 + i)^p at p = 1, 1.3, 1.6, and the ratio to the monomial is one
    // constant when its coefficient of variation is under 1e-9: this command's own scheme,
    // through the one fixed-point owner (canonical/fixed-points.ts).
    const recovered = api.recoverMonomialPrefactor(
      (point) => {
        const scope = Object.fromEntries(governing.map((g) => [formulaSymbol(g.name), point[g.name]!]));
        try {
          return cf.evaluate(scope);
        } catch (e) {
          // Every symbol is declared (checked above). The scope is this command's own generic
          // positive inputs, so a failure here is the formula itself (a literal division by zero,
          // an unknown function), not a value the caller gave: a malformed formula, exit 2.
          throw new UsageError('upt derive: the formula could not be evaluated at generic inputs: ' + (e as Error).message);
        }
      },
      det.monomial ?? {},
      governing.map((g) => g.name),
      { base: 1.7, step: 1, exponents: [0, 1, 2].map((j) => 1 + 0.3 * j), tolerance: 1e-9, statistic: 'cv' },
    );
    matchesMonomial = recovered.matches;
    if (matchesMonomial) mean = recovered.prefactor;
    else failed = true;
    textOut(
      matchesMonomial
        ? `  formula MATCHES the dimensional form — recovered prefactor ≈ ${api.formatQuantity(mean!)}`
        : `  formula does NOT match the dimensional monomial (different input-dependence — a decoy or different physics).`
    );
    printComparisons();
  }

  if (isJson) emitEnvelope();
  else flush();
  return classifyDetermination({
    asked: true,
    agrees: (canonicalComparisons ?? []).some((c) => c.kind === 'agrees'),
    checkFailed: failed,
    notUnique: !det.determined,
    unresolved: [],
  }).exit;
}

/**
 * The `upt derive` command derives the dimensional form of the caller's own equation.
 * With `--formula`, the command also derives the prefactor.
 */
export const command: Command = {
  name: 'derive',
  aliases: ['dim'],
  positionals: { max: Infinity },
  flags: FLAGS,
  help: commandHelp(HELP, FLAGS),
  summary: 'Derive the dimensional form of your own equation and, with --formula, the prefactor.',
  example: 'upt derive period:time length:length gravity:acceleration --formula "2*pi*sqrt(length/gravity)"',
  group: 'evaluate',
  run,
};

registerCommand(command);
