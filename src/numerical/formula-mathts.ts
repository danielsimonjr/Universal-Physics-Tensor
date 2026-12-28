/**
 * MathTS-backed scalar-formula parser.
 *
 * Backed by `@danielsimonjr/mathts-functions` (`parse(expr) → Node`,
 * `node.evaluate(scope)`). The package is a required dependency.
 *
 * SCALAR-ONLY guard: the CLI/inference contract returns a `number`. If a
 * formula evaluates to a non-number (matrix, complex, unit, function), this
 * throws a {@link FormulaError} rather than leaking MathTS types through the
 * seam.
 *
 * Bare `e` is the elementary charge. MathTS 0.28 reads bare `e` as Euler's number
 * in physics mode, so this parser binds `e` to the SI magnitude `E_SI`
 * (`1.602176634e-19`) in the evaluation scope, and `1-e^2` is ordinary
 * arithmetic. Euler's number is `exp(x)`. The name `euler` is refused. `E` stays
 * unbound.
 *
 * @module numerical/formula-mathts
 */

import { compileExpr, parse as parseMathTs } from '@danielsimonjr/mathts-functions';
import { E_SI } from '../core/constants.js';
import type { CompiledFormula, FormulaParser } from './formula-contract.js';
import { BUILTIN_FUNCTION_NAMES, callBuiltinFunction, EulerNumberError, FormulaError, unknownFunctionMessage, FormulaValueError } from './formula-contract.js';

/** MathTS physics scope: `c`, `G`, `hbar`, `e0`. Bare `e` stays Euler's number there; it is rebound below. */
const PHYSICS = { physics: true } as const;

/** Minimal structural shape of a MathTS AST node (the bits we use). */
interface MathNode {
  evaluate(scope: Record<string, number>): unknown;
  filter(predicate: (node: MathNode) => boolean): MathNode[];
  toString(): string;
  readonly isSymbolNode?: boolean;
  readonly isFunctionNode?: boolean;
  readonly name?: string;
  readonly fn?: { readonly name?: string };
}

/** Minimal structural shape of the @danielsimonjr/mathts-functions module. */
interface MathtsFunctionsModule {
  parse(expr: string): MathNode;
  compileExpr(
    expr: string,
    options: { physics: true },
  ): { evaluate(scope: Record<string, number>): unknown };
}

/** Each parser cache holds at most this many entries, evicting the oldest first. @internal */
export const MAX_FORMULA_CACHE_ENTRIES = 2048;

/** Insert a new key after a cache miss. Both maps use insertion order for FIFO. */
function remember<T>(cache: Map<string, T>, key: string, value: T): void {
  if (cache.size >= MAX_FORMULA_CACHE_ENTRIES) {
    const oldest = cache.keys().next().value;
    if (oldest !== undefined) cache.delete(oldest);
  }
  cache.set(key, value);
}

/**
 * Build a {@link FormulaParser} bound to an already-loaded mathts-functions
 * module. Pure (no I/O) — the dynamic import lives in the registry.
 *
 * Compiled formulas are memoized per expression text in a bounded FIFO map
 * (`MAX_FORMULA_CACHE_ENTRIES` entries, oldest evicted). Every cached
 * `CompiledFormula` is frozen before it is cached, so a caller cannot mutate
 * a shared entry; `evaluate(scope)` still receives the caller's scope on
 * every call, so no numeric result is cached and a scope entry always wins
 * over the built-in defaults. A formula that fails to parse is never cached:
 * it throws before any cache write and recompiles on the next attempt.
 * @internal
 */
export function createMathtsFormulaParser(
  mod: MathtsFunctionsModule,
): FormulaParser {
  // Probe each name once while resident, even if it occurs both as a callee
  // and as a quantity across formulas. A MathTS function such as gamma
  // resolves in an empty scope, but only numbers (pi, tau, …) are constants.
  // Bound unknown names too, since callers can keep submitting new symbols.
  type SymbolKind = 'number' | 'other' | 'unknown';
  const symbols = new Map<string, SymbolKind>();
  const classify = (name: string): SymbolKind => {
    const cached = symbols.get(name);
    if (cached !== undefined) return cached;
    let kind: SymbolKind;
    try {
      kind = typeof mod.parse(name).evaluate({}) === 'number' ? 'number' : 'other';
    } catch {
      kind = 'unknown';
    }
    remember(symbols, name, kind);
    return kind;
  };

  // Functions the built-in parser documents but MathTS does not define (`ln`),
  // supplied through the scope so a formula means the same under either
  // parser. Anything outside the documented list still fails.
  const shims: Record<string, (...args: number[]) => number> = {};
  for (const name of BUILTIN_FUNCTION_NAMES) {
    if (classify(name) === 'unknown') shims[name] = (...args) => callBuiltinFunction(name, args);
  }

  const formulaCache = new Map<string, CompiledFormula>();

  return {
    parse(expr: string): CompiledFormula {
      if (!expr || !expr.trim()) throw new FormulaError('empty formula');
      const cached = formulaCache.get(expr);
      if (cached !== undefined) return cached;
      let node: MathNode;
      try {
        node = mod.parse(expr);
      } catch (err) {
        throw new FormulaError(
          `parse error: ${err instanceof Error ? err.message : String(err)}`,
        );
      }

      // Collect both sets in a single AST walk, then classify distinct names.
      const callees = new Set<string>();
      const symbolNames = new Set<string>();
      for (const n of node.filter((n) => n.isFunctionNode === true || n.isSymbolNode === true)) {
        if (n.isFunctionNode && typeof n.fn?.name === 'string') callees.add(n.fn.name);
        if (n.isSymbolNode && typeof n.name === 'string') symbolNames.add(n.name);
      }
      if (symbolNames.has('euler') || callees.has('euler')) throw new EulerNumberError();
      const unknownCallee = [...callees].find((n) => !(n in shims) && classify(n) === 'unknown');
      const variables = [...symbolNames].filter((n) => !callees.has(n) && classify(n) !== 'number').sort();

      // `compileExpr` applies `{ physics: true }` on each evaluation. Bare `e` is the SI
      // magnitude through the `e: E_SI` default below, and a scope entry for `e` wins.
      // Identifier aliases are not rewritten: `parseFormula('e_charge')` keeps
      // `e_charge` so a scope `e_charge` binds. `parseScope` fans synonym spellings
      // of the same constant-registry row. `{e: E_SI, e_charge: 3}` summing to 3
      // is float64 absorption (`1.602176634e-19 + 3 === 3`), not an Euler collision
      // (`{e: 1, e_charge: 3}` is 4).
      const compiled = mod.compileExpr(expr, PHYSICS);
      const formula: CompiledFormula = Object.freeze({
        source: expr,
        variables: Object.freeze(variables),
        evaluate(scope: Record<string, number>, opts?: { readonly allowInfinity?: boolean }): number {
          if (unknownCallee !== undefined) throw new FormulaError(unknownFunctionMessage(unknownCallee));
          let result: unknown;
          try {
            result = compiled.evaluate({ ...shims, e: E_SI, ...scope });
          } catch (err) {
            // `compileExpr` quotes the name (`Undefined symbol "process"`).
            // The interpreter path reports `Undefined symbol process`.
            // The one place src/ reads MathTS message text: MathTS throws a plain `Error` with no
            // symbol field, and a pre-check against the scope cannot stand in because MathTS resolves
            // some names itself (`hbar` reads as a unit). It only normalizes the text; nothing branches on it.
            // Tracked in ACTIVE.md as a MathTS follow-up (a typed undefined-symbol error).
            const message = err instanceof Error ? err.message : String(err);
            throw new FormulaError(message.replace(/^Undefined symbol "([^"]+)"$/, 'Undefined symbol $1'));
          }
          // typeof Infinity and NaN is "number", which reads as a type error.
          // A Complex is an object; "got object" hides that sqrt(-1) left the reals.
          if (typeof result !== 'number') {
            throw new FormulaValueError(`formula did not evaluate to a finite number (got ${describeNonFinite(result)})`);
          }
          if (Number.isNaN(result)) {
            throw new FormulaValueError('formula did not evaluate to a finite number (got NaN)');
          }
          if (!Number.isFinite(result) && opts?.allowInfinity !== true) {
            throw new FormulaValueError(`formula did not evaluate to a finite number (got ${describeNonFinite(result)})`);
          }
          return result;
        },
      });
      remember(formulaCache, expr, formula);
      return formula;
    },
  };
}

/** What a non-finite or non-number result was, for the error text. */
function describeNonFinite(result: unknown): string {
  if (typeof result === 'number') return String(result);
  if (result !== null && typeof result === 'object') {
    const c = result as { re?: unknown; im?: unknown; toString?: () => string };
    if (typeof c.re === 'number' && typeof c.im === 'number') {
      const text = typeof c.toString === 'function' ? c.toString() : `${c.re}+${c.im}i`;
      return `a complex number (${text})`;
    }
  }
  return typeof result;
}

const mathTsModule: MathtsFunctionsModule = {
  // MathTS's Node type is not imported; `MathNode` is the structural subset
  // this parser reads (`evaluate`, `filter`, `isSymbolNode`, `isFunctionNode`,
  // `name`, `fn`), every member of which exists on a MathTS node.
  parse: (expr) => parseMathTs(expr) as unknown as MathNode,
  compileExpr: (expr, options) => compileExpr(expr, options),
};

/** The MathTS formula parser. @internal */
export const mathtsFormulaParser: FormulaParser = createMathtsFormulaParser(mathTsModule);

/** Parse a scalar formula. @internal */
export function parseFormula(expr: string): CompiledFormula {
  return mathtsFormulaParser.parse(expr);
}
