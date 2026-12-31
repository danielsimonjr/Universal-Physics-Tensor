[Universal Physics Tensor Reference](../../index.md) / [numerical](index.md) / verifyKillingEquation

# verifyKillingEquation

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/numerical/killing.ts:140`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/numerical/killing.ts#L140)

**Usage**

```ts
verifyKillingEquation(killingFn, metricFn, christoffelAt, x, opts)
```

Compute `||∇_μ ξ_ν + ∇_ν ξ_μ||_∞` at point `x`, returning the maximum absolute symmetrized residual over all 16 (μ, ν) pairs.

## Import

```ts
import { verifyKillingEquation } from 'universal-physics-tensor';
```

## Details

- For constant Killing fields (constantKilling=true, the default):   Uses metric compatibility to derive ∇_μ ξ_α = Γ^λ_{μβ} g_{αλ} ξ^β   algebraically — no FD at all. The residual is ABSOLUTE (metric units);   for SI Schwarzschild it is at machine precision relative to |g_tt| ≈ c².   `opts.tolerance` is not read here; use {@link checkKillingEquation} for a verdict.
- **Param:** killingFn - Factory returning ξ^μ(x) (upper index).
- **Param:** metricFn - Covariant metric g_{μν}(x).
- **Param:** christoffelAt - Christoffel accessor factory (layout-agnostic).
- **Param:** x - Evaluation point [t, r, θ, φ].
- **Param:** opts - Optional overrides (see {@link KillingEquationOptions}).
- **Returns:** Maximum absolute residual of the symmetrized Killing equation.

## TypeScript Signatures

```ts
function verifyKillingEquation(killingFn: KillingFn, metricFn: KillingMetricFn, christoffelAt: ChristoffelAtFn, x: Vec4, opts?: KillingEquationOptions): number
```

## Examples

**In[1]:=**
```ts
import { verifyKillingEquation } from 'universal-physics-tensor';
import {
  schwarzschildKillingT,
  schwarzschildGFn,
  schwarzschildChristoffelFn,
  schwarzschildRs,
} from '../tests/fixtures/schwarzschild.js'; // or your own metric closures

const M = 1.989e30; // solar mass, kg
const r_s = schwarzschildRs(M);
const x: [number, number, number, number] = [0, 5 * r_s, Math.PI / 2, 0];

// Christoffel accessor wrapping the flat Float64Array layout (BR-2)
const gammaFn = schwarzschildChristoffelFn(M);
const christoffelAccessAt = (pt: [number, number, number, number]) => {
  const arr = gammaFn(pt);
  return (lam: number, mu: number, nu: number) => arr[16 * lam + 4 * mu + nu];
};

const residual = verifyKillingEquation(
  schwarzschildKillingT,
  schwarzschildGFn(M),
  christoffelAccessAt,
  x,
  { constantKilling: true },
);
// residual < 1e-12 for the exact time-translation Killing field
```
*Not executed during generation.*

## See Also

[`checkKillingEquation`](checkKillingEquation.md) · [`ChristoffelAccess`](ChristoffelAccess.md) · [`ChristoffelAtFn`](ChristoffelAtFn.md) · [`evaluateConservedCharge`](evaluateConservedCharge.md) · [`KillingEquationCheck`](KillingEquationCheck.md) · [`KillingEquationOptions`](KillingEquationOptions.md)

## Reference

- [Public API index](../../../API.md)
- [numerical category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/numerical/killing.ts#L140`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/numerical/killing.ts#L140)

<!-- END GENERATED -->
