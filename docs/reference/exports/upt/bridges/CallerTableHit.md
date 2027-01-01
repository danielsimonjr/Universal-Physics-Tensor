[Universal Physics Tensor Reference](../../index.md) / [bridges](index.md) / CallerTableHit

# CallerTableHit

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/bridges/caller-table.ts:50`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/bridges/caller-table.ts#L50)

**Usage**

```ts
interface CallerTableHit
```

A comparison that uses a value outcome.

## Import

```ts
import type { CallerTableHit } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface CallerTableHit
```

## Public Members

<a id="member-status"></a>
- `readonly status: "confronted"` — *Unverified: no doc comment*
<a id="member-outcome"></a>
- `readonly outcome: ConfrontationDataHandling & { readonly kind: 'value'; readonly predicted: number; readonly observed: number; readonly sigma: number; readonly residualInSigma: number; readonly withinObserved: boolean; readonly units: string; readonly provenance: ObservationProvenance; readonly measured?: { readonly quantity: string; readonly value: number; readonly sigma: number; readonly source: string; readonly derivation: string; }; }` — *Unverified: no doc comment*

## See Also

[`CallerTableRefusal`](CallerTableRefusal.md) · [`CallerTableRequest`](CallerTableRequest.md) · [`CallerTableResult`](CallerTableResult.md) · [`MeasuredCouplingRow`](MeasuredCouplingRow.md) · [`requestCallerTableConfrontation`](requestCallerTableConfrontation.md) · [`RunningProcedure`](RunningProcedure.md)

## Reference

- [Public API index](../../../API.md)
- [bridges category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/bridges/caller-table.ts#L50`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/bridges/caller-table.ts#L50)

<!-- END GENERATED -->
