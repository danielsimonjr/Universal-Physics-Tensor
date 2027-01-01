[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / EquationAnalysis

# EquationAnalysis

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/composition/user-equation.ts:414`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/user-equation.ts#L414)

**Usage**

```ts
interface EquationAnalysis
```

Full analysis of a user equation against a catalog name→dimension map: the `user` junction (for the graph), the dimensional verdict (RHS dimension vs the target's catalog dimension), and "did you mean?" hints (dimension-based when a single unknown's dimension can be inferred, else name-similarity).

## Import

```ts
import type { EquationAnalysis } from 'universal-physics-tensor';
```

## Details

- Physics constants (`hbar`, `c`, `k_B`, …) are supplied to the parser with their real dimensions (from `CONSTANTS`) so the dimensional check is correct.

### TypeScript signatures

```ts
interface EquationAnalysis
```

## Public Members

<a id="member-junction"></a>
- `readonly junction: VizJunction` — The user junction with each resolved name, or the raw name when it did not bind. Use it for the label and the comparisons. Do not give it to `buildVizModel`: use `graphJunction`.
<a id="member-graphjunction"></a>
- `readonly graphJunction: VizJunction` — The junction as the graph reads it. A name that did not bind is keyed `<name> (unbound)`, so it never joins a catalog node that has the same spelling.
<a id="member-parseerror"></a>
- `readonly parseError: string | null` — Set when the RHS is not dimensionally well-formed (then dims are null).
<a id="member-rhsdimension"></a>
- `readonly rhsDimension: Dimension | null` — *Unverified: no doc comment*
<a id="member-targetdimension"></a>
- `readonly targetDimension: Dimension | null` — *Unverified: no doc comment*
<a id="member-consistent"></a>
- `readonly consistent: boolean | null` — rhsDimension === targetDimension; null when unknowable or parse failed.
<a id="member-hints"></a>
- `readonly hints: readonly EquationHint[]` — *Unverified: no doc comment*
<a id="member-shortbindings"></a>
- `readonly shortBindings: readonly ShortBinding[]` — One-letter names that resolved to a catalog quantity. A one-letter name is the likeliest to mean something else: the catalog's `a` is perihelion's semi-major axis, a length, and the Unruh formula's `a` is an acceleration (persona finding W6).
<a id="member-placeholders"></a>
- `readonly placeholders: readonly string[]` — RHS names given a dimensionless placeholder because they did not resolve. The placeholder supports parsing and hints. The RHS dimension is withheld until these names are bound.
<a id="member-naturalnote"></a>
- `readonly naturalNote?: string` — Set when `--natural` / `--geometrized` reconciled the two dimensions.

## See Also

[`analyzeUserEquation`](analyzeUserEquation.md) · [`EquationHint`](EquationHint.md) · [`equationLanding`](equationLanding.md) · [`EquationLanding`](EquationLanding-interface-2.md) · [`parseUserEquation`](parseUserEquation.md) · [`ShortBinding`](ShortBinding.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/user-equation.ts#L414`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/user-equation.ts#L414)

<!-- END GENERATED -->
