[Universal Physics Tensor Reference](../../index.md) / [visualization](index.md) / renderNotation

# renderNotation

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `./visualization/notation` · **Source:** [`src/visualization/notation.ts:49`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/visualization/notation.ts#L49)

**Usage**

```ts
renderNotation(input, options?)
```

Render a quantity or a tensor cell's LaTeX equation to standalone SVG (default) or presentation MathML. Numeric options apply only to quantities. SciEngJS runs in a Node worker and rejects invalid TeX. The returned string contains markup.

## Import

```ts
import { renderNotation } from 'universal-physics-tensor/visualization/notation';
```

## Details

### TypeScript signatures

```ts
function renderNotation(input: number | Pick<CellBase, 'equation'>, options?: QuantityNotation & { readonly format?: 'svg' | 'mathml'; }): Promise<string>
```

## See Also

[`formatQuantityLatex`](formatQuantityLatex.md) · [`QuantityNotation`](QuantityNotation.md)

## Reference

- [Public API index](../../../API.md)
- [visualization category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/visualization/notation.ts#L49`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/visualization/notation.ts#L49)

<!-- END GENERATED -->
