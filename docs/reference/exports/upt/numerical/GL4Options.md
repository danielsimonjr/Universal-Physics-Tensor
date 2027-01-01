[Universal Physics Tensor Reference](../../index.md) / [numerical](index.md) / GL4Options

# GL4Options

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/numerical/gl4-integrator.ts:76`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/numerical/gl4-integrator.ts#L76)

**Usage**

```ts
interface GL4Options
```

Options for `integrateGeodesicGL4`.

## Import

```ts
import type { GL4Options } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface GL4Options
```

## Public Members

<a id="member-steps"></a>
- `readonly steps: number` — Number of integration steps (uniform-step baseline; may be subdivided by adaptive step-halving).
<a id="member-taumax"></a>
- `readonly tauMax: number` — Final proper time τ_max (initial τ = 0).
<a id="member-ginversefn"></a>
- `readonly gInverseFn: (x: readonly number[]) => Float64Array` — Inverse-metric closure (v0.9.0 O-1 flat layout): `gInverseFn(x)[μ*dim + ν] = g^{μν}(x)`, row-major Float64Array(dim²).
<a id="member-dginversefn"></a>
- `readonly dgInverseFn: (x: readonly number[]) => Float64Array` — Partial derivatives of the inverse metric. Index order (v0.9.0 O-1 flat layout): `dgInverseFn(x)[lambda*dim² + mu*dim + nu] = ∂_lambda g^{mu nu}` at coords x. (I2: axis semantics pinned here to prevent silent transposition bugs.)
<a id="member-picardtol"></a>
- `readonly picardTol?: number` — Picard fixed-point tolerance (default chosen in Task 2).
<a id="member-picardmaxiter"></a>
- `readonly picardMaxIter?: number` — Picard fixed-point iteration cap (default chosen in Task 2).
<a id="member-hmin"></a>
- `readonly hMin?: number` — Adaptive step-halving floor (I4). If step-halving reaches h_min, throws with diagnostic.
<a id="member-domainminradius"></a>
- `readonly domainMinRadius?: number` — Minimum radial coordinate (or domain analog) — abort integration if the trajectory crosses inside this radius (e.g., the Schwarzschild event horizon at r = r_s).
<a id="member-onstep"></a>
- `readonly onStep?: ((event: { step: number; iterations: number; halvings: number; }) => void)` — v0.5.1 PD-4: opt-in per-step diagnostics callback. Fires once per successful step with the Picard iteration count consumed and whether adaptive step-halving had to subdivide (an "exhaustion" event from the caller's perspective: the original h failed Picard and was halved). Used by the gated `GL4_LONG=1` Mercury 100-orbit Picard-convergence test to measure the failure fraction across millions of steps without polluting the integrator's return shape for normal callers. - `iterations`: Picard iteration count actually consumed at the successful step size (always 1..picardMaxIter). - `halvings`: number of step-halvings the step required before succeeding (0 = first try; ≥1 means original h hit picardMaxIter).

## See Also

[`GL4Snapshot`](GL4Snapshot.md) · [`GL4State`](GL4State.md) · [`integrateGeodesicGL4`](integrateGeodesicGL4.md) · [`bianchiResidual`](bianchiResidual.md) · [`checkKillingEquation`](checkKillingEquation.md) · [`ChristoffelAccess`](ChristoffelAccess.md)

## Reference

- [Public API index](../../../API.md)
- [numerical category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/numerical/gl4-integrator.ts#L76`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/numerical/gl4-integrator.ts#L76)

<!-- END GENERATED -->
