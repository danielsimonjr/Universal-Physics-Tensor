/**
 * Compose the registered symbolic chains. Rendering consumes a single printed
 * equation and never supplies values to evaluation or simplification.
 */
import type { FlagSpec } from '../args.js';
import { registerCommand, type Command, type CommandCtx } from '../command.js';
import { commandHelp, JSON_FLAG } from '../flag-help.js';
import { CliError, UsageError } from '../errors.js';
import { emitJson } from '../output.js';
import type { ExprNode } from '../../dimensional/validator.js';
import { EVAL_STUBS, primaryUnitLabel, printDisplay, printEval, printLatex, latexName } from '../expr-print.js';

const FLAGS: FlagSpec[] = [
  {
    name: '--simplify',
    valueStyle: 'none',
    description: 'Fold each composed AST with MathTS, then check the fold dimensionally and numerically.',
  },
  {
    name: '--chain',
    valueStyle: 'attached',
    description: 'Select one equation for --render by exact ID, CT-1 (erasure energy) or CT-1b (temperature).',
  },
  {
    name: '--render',
    valueStyle: 'attached',
    description: 'Write one equation as svg or mathml using optional @danielsimonjr/sciengjs. Requires --chain and excludes --json.',
  },
  JSON_FLAG,
];

const HELP = `upt symbolic [--simplify] [--chain=ID --render=FORMAT]
        Compose bridges' SYMBOLIC (AST) forms, not just their numeric
        evaluators (the Observable contract). Shows the CT-1 / CT-1b chains
        composed by substitution, dimensionally validated and evaluable.
        With --simplify, folds the composed AST via MathTS (k_B cancels),
        re-validated dimensionally + numerically. Each chain also prints an
        'eval form': a runnable \`upt eval\` command, fully grouped, that
        reproduces the printed value, a LaTeX form (\\frac for every
        division) and a symbol table: each symbol's meaning, value, SI unit
        and the source of a constant or the point an input is evaluated at.
        To write only the selected equation to stdout, use e.g.
        upt symbolic --chain=CT-1 --render=svg
        Add --simplify to render the folded equation.`;

function exprToString(n: ExprNode): string {
  return printDisplay(n) ?? `⟨${n.kind}⟩`;
}

/**
 * The composed formula as a runnable `upt eval` input, with every constant
 * and leaf bound, so copying it reproduces the printed value. `null` when the
 * AST holds a node the scalar evaluator cannot take.
 */
function evalFormOf(
  n: ExprNode,
  api: CommandCtx['api'],
  point: Readonly<Record<string, number>>,
): { formula: string; bindings: string[] } | null {
  const formula = printEval(n);
  if (formula === null) return null;
  const names: string[] = [];
  // The leaves under `op` arguments only: a node the scalar evaluator cannot take has no eval form.
  api.forEachScalarLeaf(n, (leaf) => {
    if (!names.includes(leaf.name)) names.push(leaf.name);
  }, {});
  const bindings: string[] = [];
  for (const name of names) {
    if (name in EVAL_STUBS || api.isDecimalLiteral(name)) continue;
    const value = api.CONSTANTS[name]?.value ?? point[name];
    if (value === undefined) return null;
    bindings.push(`${name}=${value}`);
  }
  return { formula, bindings };
}

const showEvalForm = (f: { formula: string; bindings: string[] } | null): string =>
  f === null ? 'none (a node the scalar evaluator cannot take)' : `upt eval "${f.formula}" ${f.bindings.join(' ')}`;

/** One row of the symbol table (audit I10). */
interface SymbolRow {
  readonly symbol: string;
  readonly meaning: string;
  readonly value: number;
  readonly unit: string;
  readonly source: string;
}

const SOLAR_MASS_SOURCE =
  'evaluation point: the solar mass 1.989e30 kg, the rounded value the repository uses (core/constants.ts M_SUN_SI)';

/**
 * Every named symbol of the formula, in order of first use: a registered constant with its meaning,
 * unit and source; an input with its quantity and the point it is evaluated at. Numeric literals are
 * not symbols. `null` when a name is neither, so no row is ever invented.
 */
function symbolTable(
  n: ExprNode,
  api: CommandCtx['api'],
  inputs: readonly { name: string; symbol: string; dim: Parameters<CommandCtx['api']['format']>[0] }[],
  point: Readonly<Record<string, number>>,
): SymbolRow[] | null {
  const names: string[] = [];
  api.forEachScalarLeaf(n, (leaf) => {
    if (!names.includes(leaf.name) && !api.isDecimalLiteral(leaf.name)) names.push(leaf.name);
  }, {});
  const rows: SymbolRow[] = [];
  for (const name of names) {
    const c = api.CONSTANTS[name];
    const info = api.CONSTANT_PROVENANCE[name];
    if (c !== undefined && info !== undefined) {
      rows.push({ symbol: name, meaning: info.meaning, value: c.value, unit: info.unit, source: info.source });
      continue;
    }
    const q = inputs.find((i) => i.name === name);
    const v = point[name];
    if (q === undefined || v === undefined) return null;
    rows.push({
      symbol: name,
      meaning: `input quantity ${q.name} (symbol ${q.symbol}), ${api.format(q.dim)}`,
      value: v,
      unit: primaryUnitLabel(api, q.name, q.dim),
      source: name === 'mass' && v === api.M_SUN_KG ? SOLAR_MASS_SOURCE : 'evaluation point',
    });
  }
  return rows;
}

function showSymbolTable(rows: readonly SymbolRow[] | null, out: CommandCtx['out']): void {
  if (rows === null) {
    out('      symbols:    none (a name is neither a registered constant nor an input)');
    return;
  }
  out('      symbols:');
  const w = (k: keyof SymbolRow): number => Math.max(...rows.map((r) => String(r[k]).length));
  const [ws, wm, wv, wu] = [w('symbol'), w('meaning'), w('value'), w('unit')];
  for (const r of rows) {
    out(`        ${r.symbol.padEnd(ws)}  ${r.meaning.padEnd(wm)}  ${String(r.value).padEnd(wv)} ${r.unit.padEnd(wu)}  ${r.source}`);
  }
}

const latexOf = (name: string, leaves: readonly string[], n: ExprNode): string | null => {
  const rhs = printLatex(n);
  return rhs === null ? null : `${latexName(name)}(${leaves.map(latexName).join(', ')}) = ${rhs}`;
};

async function renderEquation(chain: string, equation: string | null, format: 'svg' | 'mathml'): Promise<string> {
  if (equation === null) {
    throw new CliError(`upt symbolic: ${chain} contains an expression without a LaTeX form. Inspect it without --render and --chain.`);
  }
  const { renderNotation } = await import('../../visualization/notation.js');
  try {
    return await renderNotation({ equation }, { format });
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    if (error instanceof Error && 'code' in error && error.code === 'ERR_MODULE_NOT_FOUND'
        && message.includes("'@danielsimonjr/sciengjs'")) {
      throw new CliError('upt symbolic: rendering requires SciEngJS. Run npm install @danielsimonjr/sciengjs alongside UPT.');
    }
    throw new CliError(`upt symbolic: cannot render ${chain} as ${format}: ${message}. Inspect its LaTeX without --render and --chain.`);
  }
}

async function run(ctx: CommandCtx): Promise<number> {
  const { args, api, out } = ctx;
  const doSimplify = args.flags.has('simplify');
  const isJson = args.flags.has('json');
  const demo = api.demonstrationEdges();
  const chains = [
    { id: 'CT-1', first: demo.hawking, second: demo.landauer, description: '(Hawking temperature composed with Landauer erasure, via temperature)' },
    {
      id: 'CT-1b',
      first: demo.schwarzschild,
      second: demo.hawkingViaRadius,
      description: '(Schwarzschild radius composed with Hawking temperature, name-match junction)',
    },
  ];

  const format = args.flags.get('render')?.[0];
  const chain = args.flags.get('chain')?.[0];
  if (format !== undefined || chain !== undefined) {
    if (isJson) throw new UsageError('upt symbolic: --json cannot be combined with --render or --chain.');
    if (format !== 'svg' && format !== 'mathml') {
      throw new UsageError('upt symbolic: choose --render=svg or --render=mathml with --chain.');
    }
    const selected = chains.find(({ id }) => id === chain);
    if (!selected) throw new UsageError('upt symbolic: select exactly one equation with --chain=CT-1 or --chain=CT-1b.');
    const composed = api.composeSymbolic(selected.first, selected.second);
    const result = doSimplify ? await api.simplifyObservable(composed) : composed;
    const equation = latexOf(result.name, result.leaves, result.expr);
    ctx.write(await renderEquation(selected.id, equation, format));
    return 0;
  }

  const jsonResult: unknown[] = [];

  if (!isJson) {
    out('\nSymbolic bridge composition — composing the SYMBOLIC forms, not just numbers');
    out('(the Observable contract: composed AST, dimensionally validated + numerically evaluable)\n');
  }

  for (const { first, second, id, description } of chains) {
    const label = `${id.padEnd(5)} ${description}`;
    const obs = api.composeSymbolic(first, second);
    const point = { mass: api.M_SUN_KG };
    const num = obs.evaluate(point);
    const inputs = [...first.sources, ...second.sources];
    // Every edge whose catalog status is below established grades the chain; name each one.
    const graded = [first, second].filter(
      (edge) => edge.beId !== null && api.catalogEntry(edge.beId)?.status !== 'established',
    );
    const grade =
      graded.length === 0
        ? null
        : { confidence: api.composeEdges(first, second).confidence, gradedBy: graded.map((edge) => api.catalogEdgeKey(edge.beId!)) };

    if (!isJson) {
      out(`  ● ${label}`);
      out(`      composed:   ${obs.name}(${obs.leaves.join(',')}) = ${exprToString(obs.expr)}`);
    }

    if (doSimplify) {
      const s = await api.simplifyObservable(obs);
      const sNum = s.evaluate({ mass: api.M_SUN_KG });
      if (isJson) {
        jsonResult.push({
          label,
          name: s.name,
          leaves: s.leaves,
          expr: exprToString(s.expr),
          latex: latexOf(s.name, s.leaves, s.expr),
          evalForm: evalFormOf(s.expr, api, point),
          symbols: symbolTable(s.expr, api, inputs, point),
          dim: api.format(s.dim),
          value: sNum,
          ...(grade ?? {}),
          simplified: true,
        });
      } else {
        const tag = s.expr === obs.expr ? '  (unchanged — minimal, or not reducible here)' : '';
        out(`      simplified: ${s.name}(${s.leaves.join(',')}) = ${exprToString(s.expr)}${tag}`);
        out(`      latex:      ${latexOf(s.name, s.leaves, s.expr) ?? 'none (a node the printer cannot take)'}`);
        out(`      eval form:  ${showEvalForm(evalFormOf(s.expr, api, point))}`);
        showSymbolTable(symbolTable(s.expr, api, inputs, point), out);
        out(`      value @ mass = M_sun:  ${api.formatQuantity(sNum)} ${primaryUnitLabel(api, s.name, s.dim)}  (= composed, ${api.format(s.dim)})`);
      }
    } else if (isJson) {
      jsonResult.push({
        label,
        name: obs.name,
        leaves: obs.leaves,
        expr: exprToString(obs.expr),
        latex: latexOf(obs.name, obs.leaves, obs.expr),
        evalForm: evalFormOf(obs.expr, api, point),
        symbols: symbolTable(obs.expr, api, inputs, point),
        dim: api.format(obs.dim),
        value: num,
        ...(grade ?? {}),
      });
    } else {
      out(`      latex:      ${latexOf(obs.name, obs.leaves, obs.expr) ?? 'none (a node the printer cannot take)'}`);
      out(`      eval form:  ${showEvalForm(evalFormOf(obs.expr, api, point))}`);
      showSymbolTable(symbolTable(obs.expr, api, inputs, point), out);
      out(`      dimension: ${api.format(obs.dim)}   (validated on the composed AST)`);
      out(`      value @ mass = M_sun:  ${api.formatQuantity(num)} ${primaryUnitLabel(api, obs.name, obs.dim)}`);
    }
    if (!isJson && grade !== null) {
      const pages = grade.gradedBy.join(' and ');
      out(
        `      confidence: ${grade.confidence}. This chain stays provisional. ` +
          `upt atlas ${pages} ${graded.length === 1 ? "shows that edge's formalRef; that page is not" : "show those edges' formalRefs; neither page is"} this grade.`,
      );
    }
    if (!isJson) out('');
  }

  if (isJson) {
    emitJson({ command: 'symbolic', result: jsonResult }, ctx.write);
    return 0;
  }

  out('  Both compose by AST substitution at the junction and match the numeric composeEdges');
  out(
    '  pipeline to float precision.'
      + (doSimplify
        ? ' --simplify folds the composed AST via MathTS (k_B cancels), guarded by re-validation.'
        : ' Pass --simplify to fold the composed AST via MathTS.')
  );
  return 0;
}

/**
 * The `upt symbolic` command composes the symbolic forms of the registered bridge chains.
 * The command validates each chain by dimension and prints a runnable `upt eval` form.
 */
export const command: Command = {
  name: 'symbolic',
  aliases: ['compose-symbolic'],
  flags: FLAGS,
  help: commandHelp(HELP, FLAGS),
  summary: 'Compose the symbolic forms of the registered bridge chains.',
  example: 'upt symbolic',
  group: 'evaluate',
  run,
};

registerCommand(command);
