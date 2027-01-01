[Universal Physics Tensor Reference](../../index.md) / [bridges](index.md) / ObservationProvenance

# ObservationProvenance

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/bridges/observations/types.ts:10`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/bridges/observations/types.ts#L10)

**Usage**

```ts
interface ObservationProvenance
```

Provenance every observation record must carry.

## Import

```ts
import type { ObservationProvenance } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface ObservationProvenance
```

## Public Members

<a id="member-citation"></a>
- `readonly citation: string` — Paper + locus, e.g. "Bertotti-Iess-Tortora 2003, Nature 425:374".
<a id="member-year"></a>
- `readonly year: number` — *Unverified: no doc comment*
<a id="member-retrieved"></a>
- `readonly retrieved: string` — ISO date the value was transcribed into the repo.
<a id="member-note"></a>
- `readonly note?: string` — Caveats: what was digitized, unit conversions, model conventions.

## See Also

[`combineInQuadrature`](combineInQuadrature.md) · [`ConfrontationDataHandling`](ConfrontationDataHandling.md) · [`ConfrontationIndependence`](ConfrontationIndependence.md) · [`ConfrontationOutcome`](ConfrontationOutcome.md) · [`ConfrontationPreprocessing`](ConfrontationPreprocessing.md) · [`consistencyComparison`](consistencyComparison.md)

## Reference

- [Public API index](../../../API.md)
- [bridges category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/bridges/observations/types.ts#L10`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/bridges/observations/types.ts#L10)

<!-- END GENERATED -->
