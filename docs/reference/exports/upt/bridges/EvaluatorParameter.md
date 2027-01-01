[Universal Physics Tensor Reference](../../index.md) / [bridges](index.md) / EvaluatorParameter

# EvaluatorParameter

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/bridges/evaluators.ts:35`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/bridges/evaluators.ts#L35)

**Usage**

```ts
interface EvaluatorParameter
```

One named input of an evaluator.

## Import

```ts
import type { EvaluatorParameter } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface EvaluatorParameter
```

## Public Members

<a id="member-defaultvalue"></a>
- `readonly defaultValue?: number` — Value in the parameter unit when no binding is supplied.
<a id="member-key"></a>
- `readonly key: string` — *Unverified: no doc comment*
<a id="member-quantity"></a>
- `readonly quantity: string` — *Unverified: no doc comment*
<a id="member-symbol"></a>
- `readonly symbol: string` — *Unverified: no doc comment*
<a id="member-unit"></a>
- `readonly unit: string` — *Unverified: no doc comment*
<a id="member-meaning"></a>
- `readonly meaning: string` — *Unverified: no doc comment*
<a id="member-geometry"></a>
- `readonly geometry?: GeometryRole` — *Unverified: no doc comment*
<a id="member-temperature"></a>
- `readonly temperature?: "absolute"` — *Unverified: no doc comment*
<a id="member-sign"></a>
- `readonly sign?: "any" | "nonnegative" | "positive"` — The sign this input must have; the catalog loader turns it into a validity clause.
<a id="member-angular"></a>
- `readonly angular?: true` — An angular frequency in rad/s. A cycle unit (Hz, rpm) given to it is multiplied by 2π.
<a id="member-alternates"></a>
- `readonly alternates?: readonly ParameterAlternate[]` — *Unverified: no doc comment*
<a id="member-optional"></a>
- `readonly optional?: true` — Derived: the parameter has a default or only an extra output reads it.

## See Also

[`EvaluatorSpec`](EvaluatorSpec.md) · [`GeometryRole`](GeometryRole.md) · [`ParameterAlternate`](ParameterAlternate.md) · [`adjudicateBridgeEntry`](adjudicateBridgeEntry.md) · [`adjudicateCatalog`](adjudicateCatalog.md) · [`AdjudicationVerdict`](AdjudicationVerdict.md)

## Reference

- [Public API index](../../../API.md)
- [bridges category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/bridges/evaluators.ts#L35`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/bridges/evaluators.ts#L35)

<!-- END GENERATED -->
