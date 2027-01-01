[Universal Physics Tensor Reference](../../index.md) / [numerical](index.md) / EinsteinEquationResidualInput

# EinsteinEquationResidualInput

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/numerical/einstein-equation.ts:52`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/numerical/einstein-equation.ts#L52)

**Usage**

```ts
interface EinsteinEquationResidualInput
```

Input bag for `evaluateEinsteinEquationResidual`.

## Import

```ts
import type { EinsteinEquationResidualInput } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface EinsteinEquationResidualInput
```

## Public Members

<a id="member-gfn"></a>
- `gFn: MetricClosure` — Covariant metric closure g_{μν}(x). Must be coordinate-dependent (the FD pipeline inside the einstein-tensor lowering samples it at perturbed points).
<a id="member-ginvfn"></a>
- `gInvFn: MetricClosure` — Contravariant metric closure g^{μν}(x). Must be the exact inverse of gFn (i.e. gFn(x) · gInvFn(x) = I for all x).
<a id="member-cosmologicalconstant"></a>
- `cosmologicalConstant: number` — Cosmological constant Λ in units consistent with the metric (m⁻² for SI). Use 0 for vacuum.
<a id="member-stressenergy"></a>
- `stressEnergy: (x: Vec4) => number[][]` — Stress-energy tensor T_μν as a 4×4 matrix closure; return zeros for vacuum.
<a id="member-x"></a>
- `x: Vec4` — Coordinate 4-vector [t, r, θ, φ] at which to evaluate the residual.

## See Also

[`evaluateEinsteinEquationResidual`](evaluateEinsteinEquationResidual.md) · [`MetricClosure`](MetricClosure.md) · [`Vec4`](Vec4.md) · [`bianchiResidual`](bianchiResidual.md) · [`checkKillingEquation`](checkKillingEquation.md) · [`ChristoffelAccess`](ChristoffelAccess.md)

## Reference

- [Public API index](../../../API.md)
- [numerical category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/numerical/einstein-equation.ts#L52`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/numerical/einstein-equation.ts#L52)

<!-- END GENERATED -->
