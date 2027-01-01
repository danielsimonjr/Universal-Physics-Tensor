[Universal Physics Tensor Reference](../../index.md) / [bridges](index.md) / ConfrontationIndependence

# ConfrontationIndependence

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** type · **Entry:** `.` · **Source:** [`src/bridges/observations/types.ts:67`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/bridges/observations/types.ts#L67)

**Usage**

```ts
type ConfrontationIndependence
```

Whether the prediction is independent of the measurement it is compared with. Separate from goodness of fit: a record can agree within 1σ and still share an input with its prediction. `no-fitted-parameter`: the prediction takes no parameter fitted to this measurement. `shares-input`: prediction and observation share `shared` (a constant, calibration, baseline, or the value itself). `not-recorded`: the record states neither.

## Import

```ts
import type { ConfrontationIndependence } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
type ConfrontationIndependence =
  | { readonly state: 'no-fitted-parameter'; readonly statement: string; readonly source: SourceRefs }
  | {
      readonly state: 'shares-input';
      readonly shared: string;
      readonly statement: string;
      readonly source: SourceRefs;
    }
  | { readonly state: 'not-recorded' };
```

## See Also

[`combineInQuadrature`](combineInQuadrature.md) · [`ConfrontationDataHandling`](ConfrontationDataHandling.md) · [`ConfrontationOutcome`](ConfrontationOutcome.md) · [`ConfrontationPreprocessing`](ConfrontationPreprocessing.md) · [`consistencyComparison`](consistencyComparison.md) · [`ConsistencyComparison`](ConsistencyComparison-interface-2.md)

## Reference

- [Public API index](../../../API.md)
- [bridges category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/bridges/observations/types.ts#L67`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/bridges/observations/types.ts#L67)

<!-- END GENERATED -->
