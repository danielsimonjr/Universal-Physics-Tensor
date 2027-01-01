[Universal Physics Tensor Reference](../../index.md) / [numerical](index.md) / CovariantEikonalResult

# CovariantEikonalResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/numerical/covariant-eikonal.ts:91`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/numerical/covariant-eikonal.ts#L91)

**Usage**

```ts
interface CovariantEikonalResult
```

Result of `evaluateCovariantEikonalNumerical`.

## Import

```ts
import type { CovariantEikonalResult } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface CovariantEikonalResult
```

## Public Members

<a id="member-eikonalresidual"></a>
- `readonly eikonalResidual: number` — Dimensionless relative residual of the eikonal equation g^μν p_μ p_ν = 0, COMPUTED at the initial wave-covector p_μ (whose radial component is solved by `reconstructNullPr` to make the covector genuinely null at r = R_far). Reported as |g^μν p_μ p_ν| normalized by the sum of the |term| magnitudes (the raw contraction is a near-cancellation of ~1e16-scale terms). A well-constructed null covector yields ~machine-ε, confirming the construction numerically rather than asserting it.
<a id="member-shapirodelaysec"></a>
- `readonly shapiroDelaySec: number` — Shapiro coordinate-time delay in seconds, computed via GL4 null-geodesic integration on the canonical (x, p) state. For the default radial geometry (`b_m = 0`) this agrees with the exact radial delay `(r_s/c) · ln((R_far − r_s)/(R_near − r_s))` to 1e-6 relative at the derived step count.
<a id="member-closedformdelaysec"></a>
- `readonly closedFormDelaySec?: number` — Optional closed-form cross-check value (seconds). Not populated by this evaluator — callers cross-check externally against `evaluateShapiroDelay`.

## See Also

[`CovariantEikonalInputs`](CovariantEikonalInputs.md) · [`evaluateCovariantEikonalNumerical`](evaluateCovariantEikonalNumerical.md) · [`bianchiResidual`](bianchiResidual.md) · [`checkKillingEquation`](checkKillingEquation.md) · [`ChristoffelAccess`](ChristoffelAccess.md) · [`ChristoffelAtFn`](ChristoffelAtFn.md)

## Reference

- [Public API index](../../../API.md)
- [numerical category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/numerical/covariant-eikonal.ts#L91`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/numerical/covariant-eikonal.ts#L91)

<!-- END GENERATED -->
