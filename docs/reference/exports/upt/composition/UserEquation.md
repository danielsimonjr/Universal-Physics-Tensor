[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / UserEquation

# UserEquation

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/composition/user-equation.ts:53`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/composition/user-equation.ts#L53)

**Usage**

```ts
interface UserEquation
```

A parsed user equation: the target quantity and its source quantities, as written (underscores preserved; constants/numbers/functions removed).

## Import

```ts
import type { UserEquation } from 'universal-physics-tensor';
```

## TypeScript Signatures

```ts
interface UserEquation
```

## Public Members

<a id="member-target"></a>
- `readonly target: string` — *Unverified: no doc comment*
<a id="member-sources"></a>
- `readonly sources: readonly string[]` — *Unverified: no doc comment*
<a id="member-text"></a>
- `readonly text: string` — The original `TARGET = EXPR` text, for the junction label.

## See Also

[`analyzeUserEquation`](analyzeUserEquation.md) · [`AnalyzeUserEquationOptions`](AnalyzeUserEquationOptions.md) · [`EquationAnalysis`](EquationAnalysis.md) · [`EquationHint`](EquationHint.md) · [`equationLanding`](equationLanding.md) · [`EquationLanding`](EquationLanding-interface-2.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/user-equation.ts#L53`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/composition/user-equation.ts#L53)

<!-- END GENERATED -->
