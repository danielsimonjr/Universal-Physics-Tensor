[Universal Physics Tensor Reference](../../index.md) / [visualization](index.md) / formatQuantityLatex

# formatQuantityLatex

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `./visualization/notation` · **Source:** [`src/visualization/notation.ts:22`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/visualization/notation.ts#L22)

**Usage**

```ts
formatQuantityLatex(value, options?)
```

Write a finite quantity as LaTeX without math delimiters. Both signed zeros print as 0. Rounding takes place before exponent selection so a carry can move to the next power.

## Import

```ts
import { formatQuantityLatex } from 'universal-physics-tensor/visualization/notation';
```

## Details

### TypeScript signatures

```ts
function formatQuantityLatex(value: number, options?: QuantityNotation): string
```

## See Also

[`QuantityNotation`](QuantityNotation.md) · [`renderNotation`](renderNotation.md)

## Reference

- [Public API index](../../../API.md)
- [visualization category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/visualization/notation.ts#L22`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/visualization/notation.ts#L22)

<!-- END GENERATED -->
