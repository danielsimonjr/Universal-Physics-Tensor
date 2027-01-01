[Universal Physics Tensor Reference](../../index.md) / [atlas](index.md) / NumericWitnessRunResult

# NumericWitnessRunResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `./atlas` · **Source:** [`src/atlas/witness-numeric.ts:104`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/atlas/witness-numeric.ts#L104)

**Usage**

```ts
interface NumericWitnessRunResult
```

A result that also carries the two-resolution record, when one was produced.

## Import

```ts
import type { NumericWitnessRunResult } from 'universal-physics-tensor/atlas';
```

## Details

### TypeScript signatures

```ts
interface NumericWitnessRunResult
```

## Public Members

<a id="member-kind"></a>
- `readonly kind: "numeric"` — *Unverified: no doc comment*
<a id="member-convergence"></a>
- `readonly convergence?: Convergence` — Absent only when evaluation threw before any number existed.
<a id="member-observedorder"></a>
- `readonly observedOrder?: ObservedOrder` — Present only when `orderResolutions` gave three or more finite, non-zero errors to fit.
<a id="member-witnessid"></a>
- `readonly witnessId: string` — The `Witness.id` this run corresponds to (`'W7b'`).
<a id="member-status"></a>
- `readonly status: WitnessStatus` — *Unverified: no doc comment*
<a id="member-reason"></a>
- `readonly reason?: UnresolvedReason` — REQUIRED when `status === 'unresolved'`, absent otherwise.
<a id="member-detail"></a>
- `readonly detail: string` — Human-readable note — never the discriminator, always the explanation.
<a id="member-elapsedms"></a>
- `readonly elapsedMs: number` — Milliseconds the runner waited.

## See Also

[`ApproximationBound`](ApproximationBound.md) · [`ATLAS_FAMILIES`](ATLAS_FAMILIES.md) · [`ATLAS_RECORD_SCHEMA_VERSION`](ATLAS_RECORD_SCHEMA_VERSION.md) · [`AtlasBridge`](AtlasBridge.md) · [`AtlasFamily`](AtlasFamily.md) · [`AtlasModel`](AtlasModel.md)

## Reference

- [Public API index](../../../API.md)
- [atlas category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/atlas/witness-numeric.ts#L104`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/atlas/witness-numeric.ts#L104)

<!-- END GENERATED -->
