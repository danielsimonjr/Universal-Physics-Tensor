/**
 * The three printed forms of a scalar composed AST (`upt symbolic`, audit F12 and I10):
 *
 * - DISPLAY: plain text for the reader, `·` for a product.
 * - EVAL: a formula `upt eval` parses, every named factor spelled so it evaluates (`8pi` → `(8*pi)`).
 * - LATEX: `\frac` for every division, `\cdot` for a product, braces for every exponent.
 *
 * Only `symbol` and `op` nodes are printed; any other node gives `null`, never a guess.
 */
import type { ExprNode } from '../dimensional/validator.js';
import type { Dimension } from '../dimensional/types.js';
import { BASES, exactlyEquals, isDimensionless, SI_BASE, siUnitOf } from '../dimensional/algebra.js';
import { isDecimalLiteral } from '../dimensional/ast-leaves.js';

interface PrintStyle {
  readonly times: string;
  readonly divide: string;
  readonly symbol: (name: string) => string;
}

const DISPLAY: PrintStyle = { times: '·', divide: ' / ', symbol: (name) => name };

/** Named numeric stubs spelled so `upt eval` parses them. */
export const EVAL_STUBS: Readonly<Record<string, string>> = {
  '8pi': '(8*pi)',
  '4pi': '(4*pi)',
  '2pi': '(2*pi)',
  ln2: 'ln(2)',
};
const EVAL: PrintStyle = { times: '*', divide: '/', symbol: (name) => EVAL_STUBS[name] ?? name };

/**
 * Precedence-aware printing. Every divisor that is not a bare power is
 * grouped, so `a / (b·c)` never prints as `a / b·c` (audit F12); a quotient
 * inside a product or as a dividend is grouped too, for the reader.
 */
function printInfix(n: ExprNode, style: PrintStyle): string | null {
  if (n.kind === 'symbol') return style.symbol(n.name);
  if (n.kind !== 'op') return null;
  const parts: string[] = [];
  for (let i = 0; i < n.args.length; i++) {
    const a = n.args[i]!;
    const s = printInfix(a, style);
    if (s === null) return null;
    const aOp = a.kind === 'op' ? a.op : null;
    const group =
      aOp !== null &&
      (n.op === '^'
        ? true
        : n.op === '/'
          ? i === 0
            ? aOp === '+' || aOp === '-' || aOp === '/'
            : aOp !== '^'
          : n.op === '*'
            ? aOp === '+' || aOp === '-' || aOp === '/'
            : n.op === '-' && i > 0 && (aOp === '+' || aOp === '-'));
    parts.push(group ? `(${s})` : s);
  }
  const sep = n.op === '*' ? style.times : n.op === '/' ? style.divide : n.op === '^' ? '^' : ` ${n.op} `;
  return parts.join(sep);
}

/**
 * The plain-text form of a scalar AST, with `·` for a product.
 * The function returns `null` for a node that is not a `symbol` or an `op`.
 */
export const printDisplay = (n: ExprNode): string | null => printInfix(n, DISPLAY);
/**
 * The form of a scalar AST that `upt eval` parses.
 * The function spells each named factor in a form that evaluates: `8pi` becomes `(8*pi)`.
 * The function returns `null` for a node that is not a `symbol` or an `op`.
 */
export const printEval = (n: ExprNode): string | null => printInfix(n, EVAL);

/** LaTeX for the constant and stub names; any other name is spelled by {@link latexName}. */
const LATEX_NAMES: Readonly<Record<string, string>> = {
  hbar: '\\hbar',
  k_B: 'k_{\\mathrm{B}}',
  '8pi': '8\\pi',
  '4pi': '4\\pi',
  '2pi': '2\\pi',
  ln2: '\\ln 2',
  pi: '\\pi',
  epsilon_0: '\\varepsilon_{0}',
  sigma_sb: '\\sigma_{\\mathrm{SB}}',
};

/** A name in LaTeX: one letter or a number as is, a hyphenated name as text, otherwise upright. */
export function latexName(name: string): string {
  const known = LATEX_NAMES[name];
  if (known !== undefined) return known;
  // A decimal literal prints as is; `Number()` also read '' and '0x10' as numbers.
  if (/^[A-Za-z]$/.test(name) || isDecimalLiteral(name)) return name;
  return name.includes('-') ? `\\text{${name}}` : `\\mathrm{${name.replace(/_/g, '\\_')}}`;
}

/** The AST in LaTeX; `null` for a node other than `symbol` or `op`. */
export function printLatex(n: ExprNode): string | null {
  if (n.kind === 'symbol') return latexName(n.name);
  if (n.kind !== 'op') return null;
  const args: string[] = [];
  for (const a of n.args) {
    const s = printLatex(a);
    if (s === null) return null;
    args.push(s);
  }
  const isOp = (a: ExprNode, ...ops: string[]): boolean => a.kind === 'op' && ops.includes(a.op);
  const paren = (s: string): string => `\\left(${s}\\right)`;
  switch (n.op) {
    case '/':
      return args.slice(1).reduce((num, den) => `\\frac{${num}}{${den}}`, args[0]!);
    case '*':
      return args.map((s, i) => (isOp(n.args[i]!, '+', '-') ? paren(s) : s)).join(' \\cdot ');
    case '^': {
      // The validator's arity guard makes `^` binary; a base that is not a symbol is grouped.
      const base = n.args[0]!.kind === 'symbol' ? args[0]! : paren(args[0]!);
      return `{${base}}^{${args[1]}}`;
    }
    case '+':
      return args.join(' + ');
    case '-':
      return args.length === 1
        ? `-${isOp(n.args[0]!, '+', '-') ? paren(args[0]!) : args[0]}`
        : args.map((s, i) => (i > 0 && isOp(n.args[i]!, '+', '-') ? paren(s) : s)).join(' - ');
  }
}


/** One coherent SI unit of the table: a scale of exactly 1 and a dimension. */
export interface CoherentUnit {
  readonly name: string;
  readonly dim: Dimension;
}

/**
 * The coherent named SI units of a unit table (`unitRows()`): scale exactly 1,
 * not dimensionless, the first spelling the table gives for each dimension
 * (`ohm` before `Ω`). The seven base units are added so a label can mix them.
 * A cycle-counting unit (`Hz`, `rpm`; the table's `cycles` flag) is never a
 * label: a 1/s output may be an angular frequency, and `Hz` would say it
 * counts cycles. Such an output reads `1/s`, which is its dimension. A unit
 * that names one kind of its dimension (`Bq`, `Gy`, `Sv`, `kat`, `lm`, `lx`,
 * `rayl`; the `kind` flag) is never a label for the same reason.
 */
function coherentUnits(
  rows: ReadonlyMap<
    string,
    { readonly scale: { readonly num: bigint; readonly den: bigint; readonly irrational: number }; readonly dim: Dimension; readonly cycles?: true; readonly kind?: true }
  >,
): CoherentUnit[] {
  const out: CoherentUnit[] = [];
  const seen: Dimension[] = [];
  const add = (name: string, dim: Dimension): void => {
    if (isDimensionless(dim) || seen.some((d) => exactlyEquals(d, dim))) return;
    seen.push(dim);
    out.push({ name, dim });
  };
  for (const [name, row] of rows) {
    if (row.cycles === true || row.kind === true) continue;
    if (row.scale.num === 1n && row.scale.den === 1n && row.scale.irrational === 1) add(name, row.dim);
  }
  for (const [k, u] of SI_BASE) {
    add(u, Object.fromEntries(BASES.map((key) => [key, key === k ? 1 : 0])) as unknown as Dimension);
  }
  return out;
}

/**
 * A dimension's label: the one coherent named unit whose dimension it is (`Pa`, `J`, `V`,
 * `ohm`, `T`), else the SI base form (`m/s`, `kg^2*m^4/(s^5*A^2)`). A product of two
 * named units is never chosen: a search over pairs once labelled a velocity `W/N` and a
 * voltage-noise density `J*ohm`, readings that are dimensionally right and physically
 * unreadable. Presentation only: the dimension is the fact, the label is a reading of it.
 */
function derivedUnitOf(dim: Dimension, units: readonly CoherentUnit[]): string {
  if (isDimensionless(dim)) return '1';
  const base = new Set(SI_BASE.map(([, u]) => u));
  const named = units.find((u) => !base.has(u.name) && exactlyEquals(u.dim, dim));
  return named === undefined ? siUnitOf(dim) : named.name;
}

/**
 * The printed unit of a quantity, the one rule every command uses. A quantity that declares
 * `displayUnit` uses it: no rule can choose `V^2/Hz` over `J*ohm` from the dimension alone. Any
 * other quantity gets one coherent named unit, else the SI base form. Presentation only.
 */
export function primaryUnitLabel(
  api: {
    quantityRecord(name: string): { readonly displayUnit?: string } | undefined;
    unitRows(): Parameters<typeof coherentUnits>[0];
  },
  name: string,
  dimension: Dimension,
): string {
  return api.quantityRecord(name)?.displayUnit ?? derivedUnitOf(dimension, coherentUnits(api.unitRows()));
}

/**
 * A compact coherent SI reading of a formula dimension. One named unit can
 * replace a group of base units if the remainder is a single base unit.
 * Retain the original label whenever the substitution saves no powers.
 */
export function compactFormulaUnit(api: Parameters<typeof primaryUnitLabel>[0], dim: Dimension): string {
  const baseLabel = siUnitOf(dim);
  const units = coherentUnits(api.unitRows());
  const label = derivedUnitOf(dim, units);
  if (label !== baseLabel || label === '1') return label;

  const base = new Set(SI_BASE.map(([, name]) => name));
  let best = baseLabel;
  let cost = BASES.reduce((sum, key) => sum + Math.abs(dim[key]), 0);
  if (cost < 4) return label;
  for (const unit of units) {
    if (base.has(unit.name)) continue;
    for (const direction of [1, -1]) {
      const residual = SI_BASE
        .map(([key, name]) => ({ name, power: dim[key] - direction * unit.dim[key] }))
        .filter((factor) => factor.power !== 0);
      const factor = residual[0];
      if (residual.length !== 1 || factor === undefined || !Number.isInteger(factor.power)) continue;
      const candidateCost = 1 + Math.abs(factor.power);
      if (candidateCost >= cost) continue;
      const power = Math.abs(factor.power);
      const other = power === 1 ? factor.name : `${factor.name}^${power}`;
      if (direction === 1) best = factor.power > 0 ? `${unit.name}*${other}` : `${unit.name}/${other}`;
      else best = factor.power > 0 ? `${other}/${unit.name}` : `1/(${unit.name}*${other})`;
      cost = candidateCost;
    }
  }
  return best;
}
