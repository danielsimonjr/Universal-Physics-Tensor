[Universal Physics Tensor Reference](../../index.md) / [bridges](index.md) / consistencyComparison

# consistencyComparison

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/bridges/observations/types.ts:206`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/bridges/observations/types.ts#L206)

**Usage**

```ts
consistencyComparison(o)
```

The actual difference of a consistency outcome, computed from its own predicted and observed values, and the compatibility decision: against its agreement bound when it has one, or observed ≥ predicted when the prediction is a lower limit.

## Import

```ts
import { consistencyComparison } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
function consistencyComparison(o: Extract<ConfrontationOutcome, { kind: 'consistency'; }>): ConsistencyComparison
```

## See Also

[`combineInQuadrature`](combineInQuadrature.md) · [`ConfrontationDataHandling`](ConfrontationDataHandling.md) · [`ConfrontationIndependence`](ConfrontationIndependence.md) · [`ConfrontationOutcome`](ConfrontationOutcome.md) · [`ConfrontationPreprocessing`](ConfrontationPreprocessing.md) · [`ConsistencyComparison`](ConsistencyComparison-interface-2.md)

## Reference

- [Public API index](../../../API.md)
- [bridges category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/bridges/observations/types.ts#L206`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/bridges/observations/types.ts#L206)

<!-- END GENERATED -->
