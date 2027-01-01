[Universal Physics Tensor Reference](../../index.md) / [numerical](index.md) / checkKillingEquation

# checkKillingEquation

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/numerical/killing.ts:315`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/numerical/killing.ts#L315)

**Usage**

```ts
checkKillingEquation(killingFn, metricFn, christoffelAt, x, opts?)
```

Check the Killing equation ∇_μ ξ_ν + ∇_ν ξ_μ = 0 at `x` against a tolerance.

## Import

```ts
import { checkKillingEquation } from 'universal-physics-tensor';
```

## Details

- Runs verifyKillingEquation with the same arguments and normalizes its absolute residual by the metric scale at `x`: `relativeResidual = residual / max(max|g_μν(x)|, 1)`. The floor of 1 keeps geometrized (order-1) metrics absolute. The verdict is `relativeResidual <= opts.tolerance` (default 1e-10). A relative test matters for SI metrics: an exact Killing field of SI Schwarzschild leaves an absolute residual up to 2.44e-4 (g_tt ≈ −9e16), about 3e-21 relative.
- **Param:** killingFn - Factory returning ξ^μ(x) (upper index).
- **Param:** metricFn - Covariant metric g_{μν}(x).
- **Param:** christoffelAt - Christoffel accessor factory (layout-agnostic).
- **Param:** x - Evaluation point [t, r, θ, φ].
- **Param:** opts - `KillingEquationOptions`; `tolerance` must be finite and > 0.
- **Returns:** `{ residual, relativeResidual, withinTolerance }`.
- **Throws:** RangeError when `opts.tolerance` is not a finite positive number.

### TypeScript signatures

```ts
function checkKillingEquation(killingFn: KillingFn, metricFn: KillingMetricFn, christoffelAt: ChristoffelAtFn, x: Vec4, opts?: KillingEquationOptions): KillingEquationCheck
```

## See Also

[`ChristoffelAccess`](ChristoffelAccess.md) · [`ChristoffelAtFn`](ChristoffelAtFn.md) · [`evaluateConservedCharge`](evaluateConservedCharge.md) · [`KillingEquationCheck`](KillingEquationCheck.md) · [`KillingEquationOptions`](KillingEquationOptions.md) · [`KillingFn`](KillingFn.md)

## Reference

- [Public API index](../../../API.md)
- [numerical category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/numerical/killing.ts#L315`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/numerical/killing.ts#L315)

<!-- END GENERATED -->
