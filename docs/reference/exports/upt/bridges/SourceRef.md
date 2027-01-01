[Universal Physics Tensor Reference](../../index.md) / [bridges](index.md) / SourceRef

# SourceRef

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** type · **Entry:** `.` · **Source:** [`src/bridges/observations/types.ts:38`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/bridges/observations/types.ts#L38)

**Usage**

```ts
type SourceRef
```

Where in this repository the support for a recorded statement is written: a path from the repository root, and either a verbatim `quote` that must occur in that file or a `symbol` the file must declare. A reference that resolves shows only that the cited text exists; it does not show that the statement it supports is true, nor that the text covers every clause.

## Import

```ts
import type { SourceRef } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
type SourceRef =
  | { readonly file: string; readonly quote: string }
  | { readonly file: string; readonly symbol: string };
```

## See Also

[`combineInQuadrature`](combineInQuadrature.md) · [`ConfrontationDataHandling`](ConfrontationDataHandling.md) · [`ConfrontationIndependence`](ConfrontationIndependence.md) · [`ConfrontationOutcome`](ConfrontationOutcome.md) · [`ConfrontationPreprocessing`](ConfrontationPreprocessing.md) · [`consistencyComparison`](consistencyComparison.md)

## Reference

- [Public API index](../../../API.md)
- [bridges category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/bridges/observations/types.ts#L38`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/bridges/observations/types.ts#L38)

<!-- END GENERATED -->
