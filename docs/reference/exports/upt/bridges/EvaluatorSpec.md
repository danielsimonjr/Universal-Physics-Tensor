[Universal Physics Tensor Reference](../../index.md) / [bridges](index.md) / EvaluatorSpec

# EvaluatorSpec

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/bridges/evaluators.ts:55`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/bridges/evaluators.ts#L55)

**Usage**

```ts
interface EvaluatorSpec
```

A callable bridge evaluator with its input contract.

## Import

```ts
import type { EvaluatorSpec } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface EvaluatorSpec
```

## Public Members

<a id="member-bridgeid"></a>
- `readonly bridgeId: number` — *Unverified: no doc comment*
<a id="member-name"></a>
- `readonly name: string` — *Unverified: no doc comment*
<a id="member-inputkeys"></a>
- `readonly inputKeys: readonly string[]` — *Unverified: no doc comment*
<a id="member-parameters"></a>
- `readonly parameters: readonly EvaluatorParameter[]` — *Unverified: no doc comment*
<a id="member-outputs"></a>
- `readonly outputs: readonly CatalogEvaluatorOutput[]` — Further numbers `run` returns beside `value`, keyed by `name`.
<a id="member-contract"></a>
- `readonly contract: InputContract` — Every spelling that binds an input, and which inputs are required. `run` checks it first.
<a id="member-run"></a>
- `run(inputs: Readonly<Record<string, number>>, want?: EvaluationWant): Record<string, number>` — Evaluate at `inputs`, keyed by parameter key, quantity, relation source, alias or alternate. Throws `UnknownInputError`, `InputTypeError`, `DuplicateInputError` or `MissingInputError` before any `DomainViolationError`. With `want` `'value'` it returns `{ value }` alone, and an input only an extra output reads is not required.

## See Also

[`EvaluatorParameter`](EvaluatorParameter.md) · [`GeometryRole`](GeometryRole.md) · [`ParameterAlternate`](ParameterAlternate.md) · [`adjudicateBridgeEntry`](adjudicateBridgeEntry.md) · [`adjudicateCatalog`](adjudicateCatalog.md) · [`AdjudicationVerdict`](AdjudicationVerdict.md)

## Reference

- [Public API index](../../../API.md)
- [bridges category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/bridges/evaluators.ts#L55`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/bridges/evaluators.ts#L55)

<!-- END GENERATED -->
