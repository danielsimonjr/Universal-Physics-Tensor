[Universal Physics Tensor Reference](../../index.md) / [numerical](index.md) / evaluateKGDispersionResidual

# evaluateKGDispersionResidual

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/numerical/klein-gordon.ts:117`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/numerical/klein-gordon.ts#L117)

**Usage**

```ts
evaluateKGDispersionResidual(input)
```

Evaluate the dimensionless free-field Klein-Gordon dispersion residual

## Import

```ts
import { evaluateKGDispersionResidual } from 'universal-physics-tensor';
```

## Details

- r = (ω² − c²k² − (m c²/ℏ)²) / (ω² + c²k² + (m c²/ℏ)²)
- r = 0 iff the plane wave φ ~ exp(i(k·x − ωt)) solves the free KG equation (□ + m²)φ = 0 — i.e. iff ω² = c²k² + (mc²/ℏ)² (Peskin & Schroeder 1995 §2.1, ω_k² = |k|² + m² in natural units, SI factors restored).
- The denominator ω² + c²k² + ω_C² is strictly positive on the validated domain (ω > 0), so r is well-defined, dimensionless, and bounded in (−1, 1): r → +1 for ω far above the mass shell, r → −1 far below.
- **Param:** input - ω (rad/s, > 0), |k| (m⁻¹, ≥ 0), m (kg, ≥ 0).
- **Returns:** Dimensionless residual r ∈ (−1, 1); 0 on the mass shell.

### TypeScript signatures

```ts
function evaluateKGDispersionResidual(input: KGDispersionResidualInput): number
```

## Examples

**In[1]:=**
```ts
import { evaluateKGDispersionResidual } from 'universal-physics-tensor';
import { C_SI } from 'universal-physics-tensor';

// Massless field: ω = ck is exactly on shell.
const k = 1e7; // m⁻¹
const r = evaluateKGDispersionResidual({
  omega_per_s: C_SI * k,
  k_per_m: k,
  mass_kg: 0,
});
// r === 0
```
*Not executed during generation.*

## See Also

[`KGDispersionResidualInput`](KGDispersionResidualInput.md) · [`KGPlaneWaveVerifyInput`](KGPlaneWaveVerifyInput.md) · [`KGPlaneWaveVerifyResult`](KGPlaneWaveVerifyResult.md) · [`verifyKleinGordonPlaneWave`](verifyKleinGordonPlaneWave.md)

## Reference

- [Public API index](../../../API.md)
- [numerical category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/numerical/klein-gordon.ts#L117`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/numerical/klein-gordon.ts#L117)

<!-- END GENERATED -->
