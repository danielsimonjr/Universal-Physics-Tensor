[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / Evaluation

# Evaluation

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** type · **Entry:** `.` · **Source:** [`src/composition/evaluate-relation.ts:51`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/evaluate-relation.ts#L51)

**Usage**

```ts
type Evaluation
```

A sourced number, or an unset coefficient.

## Import

```ts
import type { Evaluation } from 'universal-physics-tensor';
```

## Details

- A value carries what it is: `name` is the quantity the relation computes (its target), `unit` that quantity's SI unit written from `dimension` (the form `parseUnit` reads back), `meaning` the relation as its record states it (a sign convention included), and `extras` every further output whose inputs were given. `upt evaluate` prints and serializes this object; it computes no label of its own. `formula` is the edge label.

### TypeScript signatures

```ts
type Evaluation =
  | {
      readonly kind: 'value';
      readonly value: number;
      readonly dimension: Dimension;
      readonly name: string;
      readonly unit: string;
      readonly meaning: string;
      readonly extras: readonly ExtraOutput[];
    }
  | { readonly kind: 'unset'; readonly formula: string };
```

## See Also

[`evaluateRelation`](evaluateRelation.md) · [`ExtraOutput`](ExtraOutput.md) · [`adjudicationFor`](adjudicationFor.md) · [`ADJUDICATIONS`](ADJUDICATIONS.md) · [`AliasDisposition`](AliasDisposition.md) · [`analyzeUserEquation`](analyzeUserEquation.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/evaluate-relation.ts#L51`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/evaluate-relation.ts#L51)

<!-- END GENERATED -->
