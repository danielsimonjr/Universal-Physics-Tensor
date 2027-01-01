[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / explainQuantity

# explainQuantity

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/composition/explain.ts:451`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/explain.ts#L451)

**Usage**

```ts
explainQuantity(edges, target, known, opts?)
```

Explain a quantity: synthesize the identifiability verdict, the recovered value + consistency (when values are supplied), and the dimensional sufficiency of the known set into one report.

## Import

```ts
import { explainQuantity } from 'universal-physics-tensor';
```

## Details

- `known` may be a list of names (structural + dimensional analysis only) or a `name → value` map (adds value recovery and the over-determined consistency check).

### TypeScript signatures

```ts
function explainQuantity(edges: readonly BridgeEdge[], target: string, known: readonly string[] | Readonly<Record<string, number>>, opts?: ExplainOptions): QuantityExplanation
```

## See Also

[`DerivationExplanation`](DerivationExplanation.md) · [`ExplainOptions`](ExplainOptions.md) · [`QuantityExplanation`](QuantityExplanation.md) · [`adjudicationFor`](adjudicationFor.md) · [`ADJUDICATIONS`](ADJUDICATIONS.md) · [`AliasDisposition`](AliasDisposition.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/explain.ts#L451`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/explain.ts#L451)

<!-- END GENERATED -->
