[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / AnalyzeUserEquationOptions

# AnalyzeUserEquationOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/composition/user-equation.ts:127`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/composition/user-equation.ts#L127)

**Usage**

```ts
interface AnalyzeUserEquationOptions
```

Options for {@link analyzeUserEquation}.

## Import

```ts
import type { AnalyzeUserEquationOptions } from 'universal-physics-tensor';
```

## TypeScript Signatures

```ts
interface AnalyzeUserEquationOptions
```

## Public Members

<a id="member-bindshortnames"></a>
- `readonly bindShortNames?: boolean` — Bind a one-letter token that is itself a catalog quantity (`a`, `r`, …). Default false: the match is reported and not applied. The alias `T` → `temperature` is not a one-letter catalog name and still binds.
<a id="member-units"></a>
- `readonly units?: "natural" | "geometrized"` — Reconcile a dimension difference by powers of c, ħ, and (geometrized) G.

## See Also

[`analyzeUserEquation`](analyzeUserEquation.md) · [`EquationAnalysis`](EquationAnalysis.md) · [`EquationHint`](EquationHint.md) · [`equationLanding`](equationLanding.md) · [`EquationLanding`](EquationLanding-interface-2.md) · [`parseUserEquation`](parseUserEquation.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/user-equation.ts#L127`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/composition/user-equation.ts#L127)

<!-- END GENERATED -->
