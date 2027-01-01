[Universal Physics Tensor Reference](../../index.md) / [numerical](index.md) / KGDispersionResidualInput

# KGDispersionResidualInput

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/numerical/klein-gordon.ts:42`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/numerical/klein-gordon.ts#L42)

**Usage**

```ts
interface KGDispersionResidualInput
```

Input bag for evaluateKGDispersionResidual.

## Import

```ts
import type { KGDispersionResidualInput } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface KGDispersionResidualInput
```

## Public Members

<a id="member-omega-per-s"></a>
- `readonly omega_per_s: number` — Angular frequency ω of the plane wave (rad/s). Must be > 0 and finite.
<a id="member-k-per-m"></a>
- `readonly k_per_m: number` — Wavenumber magnitude |k| (m⁻¹). Must be ≥ 0 and finite.
<a id="member-mass-kg"></a>
- `readonly mass_kg: number` — Field-quantum mass m (kg). Must be ≥ 0 and finite (0 = massless field).

## See Also

[`evaluateKGDispersionResidual`](evaluateKGDispersionResidual.md) · [`KGPlaneWaveVerifyInput`](KGPlaneWaveVerifyInput.md) · [`KGPlaneWaveVerifyResult`](KGPlaneWaveVerifyResult.md) · [`verifyKleinGordonPlaneWave`](verifyKleinGordonPlaneWave.md)

## Reference

- [Public API index](../../../API.md)
- [numerical category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/numerical/klein-gordon.ts#L42`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/numerical/klein-gordon.ts#L42)

<!-- END GENERATED -->
