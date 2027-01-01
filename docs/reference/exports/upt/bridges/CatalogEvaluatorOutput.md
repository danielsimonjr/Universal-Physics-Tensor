[Universal Physics Tensor Reference](../../index.md) / [bridges](index.md) / CatalogEvaluatorOutput

# CatalogEvaluatorOutput

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/bridges/catalog-types.ts:126`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/bridges/catalog-types.ts#L126)

**Usage**

```ts
interface CatalogEvaluatorOutput
```

A second number the same record returns beside its `value`. The expression reads evaluator parameter keys, the constants, and `value`. It is computed when every parameter key it reads was given; a parameter only an output reads is optional.

## Import

```ts
import type { CatalogEvaluatorOutput } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface CatalogEvaluatorOutput
```

## Public Members

<a id="member-name"></a>
- `readonly name: string` — The result key, with its unit as a suffix (`E_F_J`).
<a id="member-unit"></a>
- `readonly unit: string` — *Unverified: no doc comment*
<a id="member-meaning"></a>
- `readonly meaning: string` — *Unverified: no doc comment*
<a id="member-expression"></a>
- `readonly expression: string` — Read over the evaluator's inputs and `value`. The output is computed when every input it reads is given.

## See Also

[`AdjudicationVerdict`](AdjudicationVerdict.md) · [`CatalogAdjudication`](CatalogAdjudication.md) · [`adjudicateBridgeEntry`](adjudicateBridgeEntry.md) · [`adjudicateCatalog`](adjudicateCatalog.md) · [`BRIDGE_EQUATIONS`](BRIDGE_EQUATIONS.md) · [`BridgeEquationEntry`](BridgeEquationEntry.md)

## Reference

- [Public API index](../../../API.md)
- [bridges category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/bridges/catalog-types.ts#L126`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/bridges/catalog-types.ts#L126)

<!-- END GENERATED -->
