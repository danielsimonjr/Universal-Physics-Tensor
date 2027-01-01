[Universal Physics Tensor Reference](../../index.md) / [numerical](index.md) / KillingEquationOptions

# KillingEquationOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/numerical/killing.ts:34`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/numerical/killing.ts#L34)

**Usage**

```ts
interface KillingEquationOptions
```

Options for {@link verifyKillingEquation}.

## Import

```ts
import type { KillingEquationOptions } from 'universal-physics-tensor';
```

## TypeScript Signatures

```ts
interface KillingEquationOptions
```

## Public Members

<a id="member-tolerance"></a>
- `readonly tolerance?: number` — Maximum tolerated RELATIVE residual, read only by {@link checkKillingEquation}: ||∇_μ ξ_ν + ∇_ν ξ_μ||_∞ / max(max_{μν} |g_{μν}(x)|, 1) ≤ tolerance. Default 1e-10. Must be finite and > 0. {@link verifyKillingEquation} ignores it and returns the raw (absolute) residual.
<a id="member-order"></a>
- `readonly order?: 4 | 2` — Finite-difference stencil order for the outer ∂_μ ξ_α partials (used only when constantKilling=false and dMetricFn is not supplied). Default 4.
<a id="member-constantkilling"></a>
- `readonly constantKilling?: boolean` — When true (default), assumes ξ^β is coordinate-independent (∂_μ ξ^β = 0) and uses the metric-compatibility identity to compute the covariant derivative purely algebraically:    ∇_μ ξ_α = Γ^λ_{μβ} g_{αλ} ξ^β  (for constant ξ^β)  This avoids all FD and any c²-scale cancellation noise. Exactly correct for the Schwarzschild time-translation (ξ^t = 1) and axial (ξ^φ = 1) fields. Set to false for spatially-varying Killing fields.
<a id="member-dmetricfn"></a>
- `readonly dMetricFn?: (x: ReadonlyArray<number>) => number[][][]` — Optional exact partial derivatives of the covariant metric (used only when constantKilling=false). dMetricFn(x)[lambda][mu][nu] = ∂_lambda g_{mu nu}. When supplied with constantKilling=false, ∂_μ g_{αβ} is exact; ∂_μ ξ^β is computed via 4th-order FD.

## See Also

[`checkKillingEquation`](checkKillingEquation.md) · [`ChristoffelAccess`](ChristoffelAccess.md) · [`ChristoffelAtFn`](ChristoffelAtFn.md) · [`evaluateConservedCharge`](evaluateConservedCharge.md) · [`KillingEquationCheck`](KillingEquationCheck.md) · [`KillingFn`](KillingFn.md)

## Reference

- [Public API index](../../../API.md)
- [numerical category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/numerical/killing.ts#L34`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/numerical/killing.ts#L34)

<!-- END GENERATED -->
