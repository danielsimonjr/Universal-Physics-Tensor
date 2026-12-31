[Universal Physics Tensor Reference](../../index.md) / [bridges](index.md) / ConfrontationOutcome

# ConfrontationOutcome

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** type · **Entry:** `.` · **Source:** [`src/bridges/observations/types.ts:91`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/bridges/observations/types.ts#L91)

**Usage**

```ts
type ConfrontationOutcome
```

Normalized confrontation result — discriminated on `kind`. Each arm carries only the fields it can honestly populate.

## Import

```ts
import type { ConfrontationOutcome } from 'universal-physics-tensor';
```

## TypeScript Signatures

```ts
type ConfrontationOutcome = ConfrontationDataHandling & (
  | {
      readonly kind: 'value';
      readonly predicted: number;
      readonly observed: number;
      readonly sigma: number;
      readonly residualInSigma: number;
      readonly withinObserved: boolean;
      readonly units: string;
      readonly provenance: ObservationProvenance;
      /**
       * Present when `observed` is DERIVED from a different measured quantity
       * rather than measured itself. BE-51's "observed" deflection is the
       * prediction times (1 + γ)/2: VLBI measured γ, not a solar-limb
       * de...
```

## See Also

[`combineInQuadrature`](combineInQuadrature.md) · [`ConfrontationDataHandling`](ConfrontationDataHandling.md) · [`ConfrontationIndependence`](ConfrontationIndependence.md) · [`ConfrontationPreprocessing`](ConfrontationPreprocessing.md) · [`consistencyComparison`](consistencyComparison.md) · [`ConsistencyComparison`](ConsistencyComparison-interface-2.md)

## Reference

- [Public API index](../../../API.md)
- [bridges category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/bridges/observations/types.ts#L91`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/bridges/observations/types.ts#L91)

<!-- END GENERATED -->
