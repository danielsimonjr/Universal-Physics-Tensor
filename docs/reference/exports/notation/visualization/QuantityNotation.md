[Universal Physics Tensor Reference](../../index.md) / [visualization](index.md) / QuantityNotation

# QuantityNotation

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `./visualization/notation` · **Source:** [`src/visualization/notation.ts:10`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/visualization/notation.ts#L10)

**Usage**

```ts
interface QuantityNotation
```

Decimal precision and exponent convention for a numeric label.

## Import

```ts
import type { QuantityNotation } from 'universal-physics-tensor/visualization/notation';
```

## TypeScript Signatures

```ts
interface QuantityNotation
```

## Public Members

<a id="member-notation"></a>
- `readonly notation?: "scientific" | "engineering"` — Scientific by default. Engineering uses powers of one thousand.
<a id="member-significantdigits"></a>
- `readonly significantDigits?: number` — From 1 to 17. Omit for the shortest decimal that reproduces the input double.

## See Also

[`formatQuantityLatex`](formatQuantityLatex.md) · [`renderNotation`](renderNotation.md)

## Reference

- [Public API index](../../../API.md)
- [visualization category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/visualization/notation.ts#L10`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/visualization/notation.ts#L10)

<!-- END GENERATED -->
