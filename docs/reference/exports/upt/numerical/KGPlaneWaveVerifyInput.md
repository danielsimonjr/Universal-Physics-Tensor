[Universal Physics Tensor Reference](../../index.md) / [numerical](index.md) / KGPlaneWaveVerifyInput

# KGPlaneWaveVerifyInput

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/numerical/klein-gordon.ts:56`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/numerical/klein-gordon.ts#L56)

**Usage**

```ts
interface KGPlaneWaveVerifyInput
```

Input bag for verifyKleinGordonPlaneWave.

## Import

```ts
import type { KGPlaneWaveVerifyInput } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface KGPlaneWaveVerifyInput
```

## Public Members

<a id="member-mass-kg"></a>
- `readonly mass_kg: number` — Field-quantum mass m (kg). Must be ≥ 0 and finite (0 = massless field).
<a id="member-k-per-m"></a>
- `readonly k_per_m: number` — Wavenumber magnitude |k| (m⁻¹). Must be ≥ 0 and finite.
<a id="member-tolerance"></a>
- `readonly tolerance?: number` — Maximum tolerated |residual| for the closure check. Default 1e-12 (the algebraic round-trip lands at the few-ULP level, ≲ 1e-15; 1e-12 leaves ~3 orders of headroom, mirroring the measure-then-lock convention of `verifyKillingEquation`).

## See Also

[`evaluateKGDispersionResidual`](evaluateKGDispersionResidual.md) · [`KGDispersionResidualInput`](KGDispersionResidualInput.md) · [`KGPlaneWaveVerifyResult`](KGPlaneWaveVerifyResult.md) · [`verifyKleinGordonPlaneWave`](verifyKleinGordonPlaneWave.md)

## Reference

- [Public API index](../../../API.md)
- [numerical category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/numerical/klein-gordon.ts#L56`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/numerical/klein-gordon.ts#L56)

<!-- END GENERATED -->
