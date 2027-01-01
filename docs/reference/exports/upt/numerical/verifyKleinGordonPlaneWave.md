[Universal Physics Tensor Reference](../../index.md) / [numerical](index.md) / verifyKleinGordonPlaneWave

# verifyKleinGordonPlaneWave

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/numerical/klein-gordon.ts:174`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/numerical/klein-gordon.ts#L174)

**Usage**

```ts
verifyKleinGordonPlaneWave(input)
```

Closure check for the free Klein-Gordon plane-wave sector (the algebraic analogue of `verifyKillingEquation`'s residual-plus-tolerance pattern): construct the exact positive dispersion root

## Import

```ts
import { verifyKleinGordonPlaneWave } from 'universal-physics-tensor';
```

## Details

- ω = √(c²k² + (m c²/ℏ)²)
- (Peskin & Schroeder 1995 §2.1) and feed it back through {@link evaluateKGDispersionResidual}, verifying the residual closes to ~0. Round-trip error is pure IEEE-754 rounding (one sqrt + one squaring over identical intermediates), so |residual| lands at the few-ULP level.
- Degenerate-domain guard: `mass_kg` and `k_per_m` must not both be zero (ω = 0 is outside the evaluator's ω > 0 domain — there is no zero-frequency plane wave).
- **Param:** input - m (kg, ≥ 0), |k| (m⁻¹, ≥ 0), optional tolerance (default 1e-12).
- **Returns:** `{ omega_per_s, residual, withinTolerance }`.

## TypeScript Signatures

```ts
function verifyKleinGordonPlaneWave(input: KGPlaneWaveVerifyInput): KGPlaneWaveVerifyResult
```

## Examples

**In[1]:=**
```ts
import { verifyKleinGordonPlaneWave } from 'universal-physics-tensor';

// Electron-mass scalar at k = 1e10 m⁻¹.
const { omega_per_s, residual, withinTolerance } = verifyKleinGordonPlaneWave({
  mass_kg: 9.1093837015e-31,
  k_per_m: 1e10,
});
// omega_per_s ≈ 7.83e20 rad/s, |residual| ≲ 1e-15, withinTolerance === true
```
*Not executed during generation.*

## See Also

[`evaluateKGDispersionResidual`](evaluateKGDispersionResidual.md) · [`KGDispersionResidualInput`](KGDispersionResidualInput.md) · [`KGPlaneWaveVerifyInput`](KGPlaneWaveVerifyInput.md) · [`KGPlaneWaveVerifyResult`](KGPlaneWaveVerifyResult.md)

## Reference

- [Public API index](../../../API.md)
- [numerical category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/numerical/klein-gordon.ts#L174`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/numerical/klein-gordon.ts#L174)

<!-- END GENERATED -->
