[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / ExplainOptions

# ExplainOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/composition/explain.ts:97`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/composition/explain.ts#L97)

**Usage**

```ts
interface ExplainOptions
```

Options for {@link explainQuantity}.

## Import

```ts
import type { ExplainOptions } from 'universal-physics-tensor';
```

## TypeScript Signatures

```ts
interface ExplainOptions
```

## Public Members

<a id="member-identifications"></a>
- `readonly identifications?: readonly QuantityIdentification[]` — *Unverified: no doc comment*
<a id="member-tolerance"></a>
- `readonly tolerance?: number` — Consistency tolerance forwarded to the retrodiction harness.
<a id="member-extradimensions"></a>
- `readonly extraDimensions?: Readonly<Record<string, Dimension>>` — Dimensions for known names that are not graph quantities (e.g. raw constants `G`, `c`, `hbar`) — lets the Buckingham layer test a known set richer than the graph's nodes.

## See Also

[`DerivationExplanation`](DerivationExplanation.md) · [`explainQuantity`](explainQuantity.md) · [`QuantityExplanation`](QuantityExplanation.md) · [`adjudicationFor`](adjudicationFor.md) · [`ADJUDICATIONS`](ADJUDICATIONS.md) · [`AliasDisposition`](AliasDisposition.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/explain.ts#L97`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/composition/explain.ts#L97)

<!-- END GENERATED -->
