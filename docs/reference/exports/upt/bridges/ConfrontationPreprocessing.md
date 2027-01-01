[Universal Physics Tensor Reference](../../index.md) / [bridges](index.md) / ConfrontationPreprocessing

# ConfrontationPreprocessing

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** type · **Entry:** `.` · **Source:** [`src/bridges/observations/types.ts:53`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/bridges/observations/types.ts#L53)

**Usage**

```ts
type ConfrontationPreprocessing
```

What was done to the source's number before it reached the comparison (averaging, selection, conversion, encoding of a stated agreement). `source` names what supports the statement. `not-recorded` means the record states nothing — it is not "no preprocessing".

## Import

```ts
import type { ConfrontationPreprocessing } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
type ConfrontationPreprocessing =
  | { readonly state: 'recorded'; readonly statement: string; readonly source: SourceRefs }
  | { readonly state: 'not-recorded' };
```

## See Also

[`combineInQuadrature`](combineInQuadrature.md) · [`ConfrontationDataHandling`](ConfrontationDataHandling.md) · [`ConfrontationIndependence`](ConfrontationIndependence.md) · [`ConfrontationOutcome`](ConfrontationOutcome.md) · [`consistencyComparison`](consistencyComparison.md) · [`ConsistencyComparison`](ConsistencyComparison-interface-2.md)

## Reference

- [Public API index](../../../API.md)
- [bridges category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/bridges/observations/types.ts#L53`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/bridges/observations/types.ts#L53)

<!-- END GENERATED -->
