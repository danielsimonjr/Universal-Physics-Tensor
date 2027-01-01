[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / regimesDiffer

# regimesDiffer

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/composition/quantity.ts:115`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/quantity.ts#L115)

**Usage**

```ts
regimesDiffer(a, b)
```

Graph membership criterion. Two attribute sets "differ" iff at least one registry axis is stated on BOTH sides with different values. Axes stated on only one side are inconclusive and do not count as a difference. The axes are the registry's (`AXES`), so an axis added there is read here.

## Import

```ts
import { regimesDiffer } from 'universal-physics-tensor';
```

## Details

- A bridge is an edge whose endpoint quantities differ; a law is an edge whose endpoints share all mutually-stated attributes.

### TypeScript signatures

```ts
function regimesDiffer(a: RegimeAttributes, b: RegimeAttributes): boolean
```

## See Also

[`Quantity`](Quantity.md) · [`RegimeAttributes`](RegimeAttributes.md) · [`adjudicationFor`](adjudicationFor.md) · [`ADJUDICATIONS`](ADJUDICATIONS.md) · [`AliasDisposition`](AliasDisposition.md) · [`analyzeUserEquation`](analyzeUserEquation.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/quantity.ts#L115`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/quantity.ts#L115)

<!-- END GENERATED -->
