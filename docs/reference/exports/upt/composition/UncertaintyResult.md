[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / UncertaintyResult

# UncertaintyResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/composition/uncertainty.ts:59`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/uncertainty.ts#L59)

**Usage**

```ts
interface UncertaintyResult
```

Result of a propagation.

## Import

```ts
import type { UncertaintyResult } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface UncertaintyResult
```

## Public Members

<a id="member-value"></a>
- `readonly value: number` — Central value f(x) (domain-checked).
<a id="member-sigma"></a>
- `readonly sigma: number` — Propagated 1σ STATISTICAL standard deviation, from the input sigmas alone. This never includes `bound.delta`. A deterministic bias and a random spread are different things and this field is only the second; see UncertaintyResult.delta.
<a id="member-delta"></a>
- `readonly delta?: number` — The DETERMINISTIC model-error bound, present only when `opts.bound` was supplied — the echo of `bound.delta`, surfaced beside `sigma` rather than folded into it. A caller needing a single envelope combines them and owns the coverage factor it chose: `k * sigma + delta`. This function will not choose `k`.
<a id="member-partials"></a>
- `readonly partials: Readonly<Record<string, number>>` — Per-input partial derivatives ∂f/∂xᵢ (central difference).
<a id="member-bound"></a>
- `readonly bound?: ApproximationBound` — Echo of `opts.bound`, present only when one was supplied.

## See Also

[`propagateUncertainty`](propagateUncertainty.md) · [`adjudicationFor`](adjudicationFor.md) · [`ADJUDICATIONS`](ADJUDICATIONS.md) · [`AliasDisposition`](AliasDisposition.md) · [`analyzeUserEquation`](analyzeUserEquation.md) · [`annotateAdjudications`](annotateAdjudications.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/uncertainty.ts#L59`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/uncertainty.ts#L59)

<!-- END GENERATED -->
