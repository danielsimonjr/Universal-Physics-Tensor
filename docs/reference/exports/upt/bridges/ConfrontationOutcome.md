[Universal Physics Tensor Reference](../../index.md) / [bridges](index.md) / ConfrontationOutcome

# ConfrontationOutcome

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** type · **Entry:** `.` · **Source:** [`src/bridges/observations/types.ts:91`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/bridges/observations/types.ts#L91)

**Usage**

```ts
type ConfrontationOutcome
```

Normalized confrontation result — discriminated on `kind`. Each arm carries only the fields it can honestly populate.

## Import

```ts
import type { ConfrontationOutcome } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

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
       * deflection to 16 digits. The report shows this measurement, and labels
       * `observed` as derived by `derivation`.
       */
      readonly measured?: {
        readonly quantity: string;
        readonly value: number;
        readonly sigma: number;
        readonly source: string;
        readonly derivation: string;
      };
    }
  | {
      readonly kind: 'upper-bound';
      readonly predicted: number;
      /** The observed upper limit. */
      readonly bound: number;
      readonly satisfied: boolean;
      /**
       * What `predicted` is. `'point'` (the default when absent): a predicted
       * value, satisfied when it lies at or below the observed limit.
       * `'encoded-bound'`: the bridge's own claim is a range `|x| ≤ predicted`,
       * satisfied when the observed limit lies inside it (BE-36). The two are
       * different comparisons and are displayed as such.
       */
      readonly predictedIs?: 'point' | 'encoded-bound';
      /**
       * Optional honesty caveat surfaced in the confront summary line — e.g. a
       * one-sided pass where only part of an asymmetric observed interval was
       * tested against a symmetric encoded bound (BE-36).
       */
      readonly caveat?: string;
      readonly units: string;
      readonly provenance: ObservationProvenance;
    }
  | {
      readonly kind: 'consistency';
      readonly predicted: number;
      readonly approaches: number;
      /** Holds what `fractionalGapIs` says; the name predates that split. */
      readonly fractionalGap: number;
      /**
       * `'agreement-bound'`: `fractionalGap` is the record's stated tolerance
       * on |observed − predicted|/|predicted|, NOT a measured difference.
       * `'observed-difference'`: it is the difference itself, and the outcome
       * carries no agreement bound. `consistencyComparison` computes the
       * difference either way.
       */
      readonly fractionalGapIs: 'agreement-bound' | 'observed-difference';
      /**
       * What `predicted` is. `'reference'` (the default when absent): a reference value the
       * observation is compared with. `'lower-limit'`: the bridge claims the range
       * `x ≥ predicted` (BE-21's KSS bound η/s ≥ 1/(4π)), decided by observed ≥ predicted. A lower
       * limit carries no agreement bound, so it requires `fractionalGapIs: 'observed-difference'`.
       */
      readonly predictedIs?: 'reference' | 'lower-limit';
      readonly units: string;
      readonly provenance: ObservationProvenance;
    }
  | {
      readonly kind: 'table';
      readonly rows: ReadonlyArray<{
        readonly label: string;
        readonly predicted: number;
        readonly observed: number;
        readonly sigma: number;
        readonly residualInSigma: number;
      }>;
      readonly units: string;
      readonly provenance: ObservationProvenance;
    }
);
```

## See Also

[`combineInQuadrature`](combineInQuadrature.md) · [`ConfrontationDataHandling`](ConfrontationDataHandling.md) · [`ConfrontationIndependence`](ConfrontationIndependence.md) · [`ConfrontationPreprocessing`](ConfrontationPreprocessing.md) · [`consistencyComparison`](consistencyComparison.md) · [`ConsistencyComparison`](ConsistencyComparison-interface-2.md)

## Reference

- [Public API index](../../../API.md)
- [bridges category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/bridges/observations/types.ts#L91`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/bridges/observations/types.ts#L91)

<!-- END GENERATED -->
