[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / ShortBinding

# ShortBinding

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/composition/user-equation.ts:387`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/composition/user-equation.ts#L387)

**Usage**

```ts
interface ShortBinding
```

A one-letter user name bound to a catalog quantity (persona finding W6).

## Import

```ts
import type { ShortBinding } from 'universal-physics-tensor';
```

## TypeScript Signatures

```ts
interface ShortBinding
```

## Public Members

<a id="member-name"></a>
- `readonly name: string` — *Unverified: no doc comment*
<a id="member-quantity"></a>
- `readonly quantity: string` — *Unverified: no doc comment*
<a id="member-dim"></a>
- `readonly dim: Dimension` — *Unverified: no doc comment*
<a id="member-bound"></a>
- `readonly bound?: false` — Present and false when a one-letter catalog name was recognised and not applied. Omitted when the name was bound.
<a id="member-othermeanings"></a>
- `readonly otherMeanings?: readonly string[]` — The other catalog quantities whose symbol or alias is this letter (`a` is also the symbol of `unruh-acceleration`). Present only when there is one or more.

## See Also

[`analyzeUserEquation`](analyzeUserEquation.md) · [`AnalyzeUserEquationOptions`](AnalyzeUserEquationOptions.md) · [`EquationAnalysis`](EquationAnalysis.md) · [`EquationHint`](EquationHint.md) · [`equationLanding`](equationLanding.md) · [`EquationLanding`](EquationLanding-interface-2.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/user-equation.ts#L387`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/composition/user-equation.ts#L387)

<!-- END GENERATED -->
