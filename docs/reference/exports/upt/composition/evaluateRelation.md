[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / evaluateRelation

# evaluateRelation

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/composition/evaluate-relation.ts:236`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/evaluate-relation.ts#L236)

**Usage**

```ts
evaluateRelation(id, bindings)
```

Evaluate `id` at `bindings`.

## Import

```ts
import { evaluateRelation } from 'universal-physics-tensor';
```

## Details

- A catalog id is `be-70` or `70`. A canonical id is `CE-sound-speed`. Binding keys are the inputs' keys, quantity names or aliases. The bindings are checked before the domain: an unknown key throws `UnknownInputError`, a non-number `InputTypeError` (a `TypeError`), a `NaN` or an infinity `NonFiniteInputError`, a key given twice `DuplicateInputError`, an absent input `MissingInputError`. A domain failure throws `DomainViolationError`. An unset coefficient returns `{ kind: 'unset', formula }` and no number. A complete finite input whose closed form is not finite (a dropped factor, a singularity) is the same unset result, not a missing input. A value carries its name, SI unit and meaning, and every extra output whose inputs were given (`extras`); an input only an extra output reads is not required.

### TypeScript signatures

```ts
function evaluateRelation(id: string | number, bindings: Readonly<Record<string, number>>): Evaluation
```

## See Also

[`Evaluation`](Evaluation.md) · [`ExtraOutput`](ExtraOutput.md) · [`adjudicationFor`](adjudicationFor.md) · [`ADJUDICATIONS`](ADJUDICATIONS.md) · [`AliasDisposition`](AliasDisposition.md) · [`analyzeUserEquation`](analyzeUserEquation.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/evaluate-relation.ts#L236`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/evaluate-relation.ts#L236)

<!-- END GENERATED -->
