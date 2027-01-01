[Universal Physics Tensor Reference](../../index.md) / [bridges](index.md) / ConsistencyComparison

# ConsistencyComparison

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/bridges/observations/types.ts:186`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/bridges/observations/types.ts#L186)

**Usage**

```ts
interface ConsistencyComparison
```

A consistency outcome's actual difference, kept apart from its agreement bound.

## Import

```ts
import type { ConsistencyComparison } from 'universal-physics-tensor';
```

## TypeScript Signatures

```ts
interface ConsistencyComparison
```

## Public Members

<a id="member-relativedifference"></a>
- `readonly relativeDifference: number` — (observed − predicted) / predicted, signed; "observed" is the outcome's `approaches`.
<a id="member-definition"></a>
- `readonly definition: "(observed − predicted) / predicted"` — *Unverified: no doc comment*
<a id="member-agreementbound"></a>
- `readonly agreementBound: number` — The record's stated tolerance on |relativeDifference|; null when the outcome carries none.
<a id="member-rule"></a>
- `readonly rule: "|difference| ≤ agreement bound" | "observed ≥ predicted lower limit"` — The rule the decision applies; null when the outcome states none.
<a id="member-withinbound"></a>
- `readonly withinBound: boolean` — The decision under `rule`: compatible (true) or not (false); null when there is no rule.

## See Also

[`combineInQuadrature`](combineInQuadrature.md) · [`ConfrontationDataHandling`](ConfrontationDataHandling.md) · [`ConfrontationIndependence`](ConfrontationIndependence.md) · [`ConfrontationOutcome`](ConfrontationOutcome.md) · [`ConfrontationPreprocessing`](ConfrontationPreprocessing.md) · [`consistencyComparison`](consistencyComparison.md)

## Reference

- [Public API index](../../../API.md)
- [bridges category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/bridges/observations/types.ts#L186`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/bridges/observations/types.ts#L186)

<!-- END GENERATED -->
