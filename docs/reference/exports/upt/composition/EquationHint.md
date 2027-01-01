[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / EquationHint

# EquationHint

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/composition/user-equation.ts:374`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/composition/user-equation.ts#L374)

**Usage**

```ts
interface EquationHint
```

A "did you mean?" suggestion for an unmatched symbol.

## Import

```ts
import type { EquationHint } from 'universal-physics-tensor';
```

## TypeScript Signatures

```ts
interface EquationHint
```

## Public Members

<a id="member-name"></a>
- `readonly name: string` — *Unverified: no doc comment*
<a id="member-suggestions"></a>
- `readonly suggestions: readonly string[]` — *Unverified: no doc comment*
<a id="member-bydimension"></a>
- `readonly byDimension: boolean` — True when the suggestions come from the symbol's INFERRED dimension.
<a id="member-constants"></a>
- `readonly constants?: readonly string[]` — Registered constants that carry the symbol's inferred dimension (`sigma` → `sigma_sb`, persona finding L5). Present only when a dimension was inferred and it is not dimensionless.

## See Also

[`analyzeUserEquation`](analyzeUserEquation.md) · [`AnalyzeUserEquationOptions`](AnalyzeUserEquationOptions.md) · [`EquationAnalysis`](EquationAnalysis.md) · [`equationLanding`](equationLanding.md) · [`EquationLanding`](EquationLanding-interface-2.md) · [`parseUserEquation`](parseUserEquation.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/user-equation.ts#L374`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/composition/user-equation.ts#L374)

<!-- END GENERATED -->
