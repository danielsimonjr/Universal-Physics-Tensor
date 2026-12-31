[Universal Physics Tensor Reference](../../index.md) / [numerical](index.md) / KillingEquationCheck

# KillingEquationCheck

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/numerical/killing.ts:284`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/numerical/killing.ts#L284)

**Usage**

```ts
interface KillingEquationCheck
```

Result of {@link checkKillingEquation}.

## Import

```ts
import type { KillingEquationCheck } from 'universal-physics-tensor';
```

## TypeScript Signatures

```ts
interface KillingEquationCheck
```

## Public Members

<a id="member-residual"></a>
- `readonly residual: number` — Raw max residual ||∇_μ ξ_ν + ∇_ν ξ_μ||_∞ in the metric's units — identical to {@link verifyKillingEquation}'s return value.
<a id="member-relativeresidual"></a>
- `readonly relativeResidual: number` — `residual / max(max_{μν} |g_{μν}(x)|, 1)`: dimensionless, the quantity the tolerance is applied to (the normalization `evaluateEinsteinEquationResidual` uses).
<a id="member-withintolerance"></a>
- `readonly withinTolerance: boolean` — `relativeResidual <= tolerance` (default 1e-10).

## See Also

[`checkKillingEquation`](checkKillingEquation.md) · [`ChristoffelAccess`](ChristoffelAccess.md) · [`ChristoffelAtFn`](ChristoffelAtFn.md) · [`evaluateConservedCharge`](evaluateConservedCharge.md) · [`KillingEquationOptions`](KillingEquationOptions.md) · [`KillingFn`](KillingFn.md)

## Reference

- [Public API index](../../../API.md)
- [numerical category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/numerical/killing.ts#L284`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/numerical/killing.ts#L284)

<!-- END GENERATED -->
