[Universal Physics Tensor Reference](../../index.md) / [numerical](index.md) / evaluateEinsteinEquationResidual

# evaluateEinsteinEquationResidual

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/numerical/einstein-equation.ts:170`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/numerical/einstein-equation.ts#L170)

**Usage**

```ts
evaluateEinsteinEquationResidual(input)
```

Evaluate the Einstein-equation scale-normalized residual at the given point.

## Import

```ts
import { evaluateEinsteinEquationResidual } from 'universal-physics-tensor';
```

## Details

- Returns `max over (μ,ν) of |G_μν + Λ g_μν − κ T_μν| / scale_μν`, where `scale_μν = max(|g_μν|, 1e-30)` to avoid division by zero on off-diagonal zero entries.
- **Why scale-normalize?** In SI units, G_tt involves cancellation of Riemann terms of order c²/r² ~ 9e16/r², leaving a FD truncation noise of O(0.25) in the absolute residual at r=3r_s. Dividing by |g_tt| ~ 6e16 gives a relative residual of ~4e-18, which is the genuine FD precision floor. Without normalization, the vacuum closure test would require a tolerance of ~1 rather than ~1e-17, making it vacuous.
- For Schwarzschild vacuum (T=0, Λ=0) the normalized residual should be near machine precision (typically < 1e-8 at all 13 sample points).
- The function is **synchronous** because `lowerNode` is synchronous — the async wrapper in `evaluateNumerical` is only for the engine-registry lookup and dimensional validation, both bypassed here by using the Float64 engine directly and passing a structurally-known-valid AST.

### TypeScript signatures

```ts
function evaluateEinsteinEquationResidual(input: EinsteinEquationResidualInput): number
```

## Examples

**In[1]:=**
```ts
import { evaluateEinsteinEquationResidual } from 'universal-physics-tensor';
import {
  schwarzschildGFn,
  schwarzschildGInverseFn,
  schwarzschildRs,
} from '../tests/fixtures/schwarzschild.js';

const M = 1.989e30;
const r_s = schwarzschildRs(M);
const x: [number, number, number, number] = [0, 5 * r_s, Math.PI / 2, 0];

const residual = evaluateEinsteinEquationResidual({
  gFn: schwarzschildGFn(M),
  gInvFn: schwarzschildGInverseFn(M),
  cosmologicalConstant: 0,
  stressEnergy: (_x) => [[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]],
  x,
});
// residual < 1e-8 for Schwarzschild vacuum (FD truncation floor)
```
*Not executed during generation.*

## See Also

[`EinsteinEquationResidualInput`](EinsteinEquationResidualInput.md) · [`MetricClosure`](MetricClosure.md) · [`Vec4`](Vec4.md) · [`bianchiResidual`](bianchiResidual.md) · [`checkKillingEquation`](checkKillingEquation.md) · [`ChristoffelAccess`](ChristoffelAccess.md)

## Reference

- [Public API index](../../../API.md)
- [numerical category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/numerical/einstein-equation.ts#L170`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/numerical/einstein-equation.ts#L170)

<!-- END GENERATED -->
