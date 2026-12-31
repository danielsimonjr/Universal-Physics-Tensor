[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / CANONICAL_CONSTANTS

# CANONICAL_CONSTANTS

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** const · **Entry:** `.` · **Source:** [`src/composition/canonical-graph.ts:99`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/composition/canonical-graph.ts#L99)

**Usage**

```ts
CANONICAL_CONSTANTS
```

The universal constants a canonical `governing` list may name, under every registered spelling, with SI value AND dimension: the canonical rows of the constant registry. A governing entry is BAKED into the evaluator iff its name AND dimension match an entry here; everything else is a physical variable (a graph node). The dimension guard is load-bearing: it stops a future same-named physical variable (e.g. orbital eccentricity `e`, dimensionless) from being silently replaced by a constant of the same name.

## Import

```ts
import { CANONICAL_CONSTANTS } from 'universal-physics-tensor';
```

## TypeScript Signatures

```ts
const CANONICAL_CONSTANTS: Readonly<Record<string, ConstantDef>>
```

## See Also

[`CANONICAL_GRAPH`](CANONICAL_GRAPH.md) · [`canonicalToEdges`](canonicalToEdges.md) · [`ConstantDef`](ConstantDef.md) · [`adjudicationFor`](adjudicationFor.md) · [`ADJUDICATIONS`](ADJUDICATIONS.md) · [`AliasDisposition`](AliasDisposition.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/canonical-graph.ts#L99`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/composition/canonical-graph.ts#L99)

<!-- END GENERATED -->
