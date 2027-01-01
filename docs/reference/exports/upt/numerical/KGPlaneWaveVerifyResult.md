[Universal Physics Tensor Reference](../../index.md) / [numerical](index.md) / KGPlaneWaveVerifyResult

# KGPlaneWaveVerifyResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/numerical/klein-gordon.ts:75`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/numerical/klein-gordon.ts#L75)

**Usage**

```ts
interface KGPlaneWaveVerifyResult
```

Result of verifyKleinGordonPlaneWave.

## Import

```ts
import type { KGPlaneWaveVerifyResult } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface KGPlaneWaveVerifyResult
```

## Public Members

<a id="member-omega-per-s"></a>
- `readonly omega_per_s: number` — The exact dispersion root ω = √(c²k² + (mc²/ℏ)²) (rad/s).
<a id="member-residual"></a>
- `readonly residual: number` — Scale-normalized dispersion residual at the constructed ω (dimensionless).
<a id="member-withintolerance"></a>
- `readonly withinTolerance: boolean` — Whether |residual| ≤ tolerance.

## See Also

[`evaluateKGDispersionResidual`](evaluateKGDispersionResidual.md) · [`KGDispersionResidualInput`](KGDispersionResidualInput.md) · [`KGPlaneWaveVerifyInput`](KGPlaneWaveVerifyInput.md) · [`verifyKleinGordonPlaneWave`](verifyKleinGordonPlaneWave.md)

## Reference

- [Public API index](../../../API.md)
- [numerical category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/numerical/klein-gordon.ts#L75`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/numerical/klein-gordon.ts#L75)

<!-- END GENERATED -->
