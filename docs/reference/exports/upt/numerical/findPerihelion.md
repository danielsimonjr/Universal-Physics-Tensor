[Universal Physics Tensor Reference](../../index.md) / [numerical](index.md) / findPerihelion

# findPerihelion

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/numerical/perihelion-finder.ts:248`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/numerical/perihelion-finder.ts#L248)

**Usage**

```ts
findPerihelion(options)
```

Find the perihelion (inner radial turning point) on a snapshot stream.

## Import

```ts
import { findPerihelion } from 'universal-physics-tensor';
```

## Details

- See module-level docstring for the algorithm. Throws if no `−→+` sign change in `dr/dτ` is found.
- **Units.** Inherited from the supplied snapshots and `gInverseFn` — the finder is metric-agnostic. For the perihelion method used by catalog relation be-52 on Schwarzschild:
- `snapshots[i].tau` — affine parameter in **seconds** (SI, the covariant-eikonal method's null normalization, used by catalog relation be-37) or **proper-time seconds** (timelike geodesics).
- `snapshots[i].x` — 4-coordinate `(t, r, θ, φ)` in **(s, m, rad, rad)** (SI).
- `snapshots[i].p` — covariant momentum (units depend on the normalization; see `integrateGeodesicGL4` JSDoc).
- `tauTolerance` — polynomial-residual tolerance on `dr/dτ`, therefore in **m/s** for SI Schwarzschild. Floor `1e-9` ⇒ tighter values are quietly clamped (see implementation).
- **Param:** options — see `FindPerihelionOptions`: - `snapshots` — `(τ, x, p)` stream from `integrateGeodesicGL4` (units as above). - `gInverseFn(x)[μ*dim+ν]` — inverse metric `g^{μν}(x)` (flat). Same units as the matching integrator call. - `tauTolerance` — bisection target on `|P(s_root)|` measured in the units of `dr/dτ` (m/s for SI Schwarzschild). - `radialIndex` — index of `r` within `x` (default `1` — standard `(t, r, θ, φ)` ordering).
- **Returns:** `{ tau, x, phi }` — affine parameter, interpolated 4-coordinate, and orbital phase `φ = x[3]` at the perihelion. Units of `tau` and `x` match the inputs; `phi` is in **radians**.
- **Throws:** Error if `snapshots.length < 2` or no `−→+` sign change in `dr/dτ`.

### TypeScript signatures

```ts
function findPerihelion(options: FindPerihelionOptions): PerihelionResult
```

## Examples

**In[1]:=**
```ts
import { findPerihelion, integrateGeodesicGL4 } from 'universal-physics-tensor';
import {
  schwarzschildDgInverseFn,
  schwarzschildGInverseFn,
  schwarzschildRs,
} from '../tests/fixtures/schwarzschild.js';

const M = 1.989e30;
const r0 = 20 * schwarzschildRs(M); // starting radius
// Canonical (x, p) state: covariant momentum p = [-E, 0, 0, L] from the
// orbit's conserved energy E and angular momentum L (see
// tests/bridges/perihelion-precession.test.ts for a full setup).
const snapshots = integrateGeodesicGL4(
  { x: [0, r0, Math.PI / 2, 0], p: [-E, 0, 0, L] },
  {
    steps: 2000,
    tauMax: 1e6,
    gInverseFn: schwarzschildGInverseFn(M),
    dgInverseFn: schwarzschildDgInverseFn(M),
  },
);

const perihelion = findPerihelion({
  snapshots,
  gInverseFn: schwarzschildGInverseFn(M),
  tauTolerance: 1e-9,
});
// perihelion.phi — azimuthal angle at closest approach (radians)
```
*Not executed during generation.*

## See Also

[`FindPerihelionOptions`](FindPerihelionOptions.md) · [`PerihelionResult`](PerihelionResult.md) · [`bianchiResidual`](bianchiResidual.md) · [`checkKillingEquation`](checkKillingEquation.md) · [`ChristoffelAccess`](ChristoffelAccess.md) · [`ChristoffelAtFn`](ChristoffelAtFn.md)

## Reference

- [Public API index](../../../API.md)
- [numerical category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/numerical/perihelion-finder.ts#L248`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/numerical/perihelion-finder.ts#L248)

<!-- END GENERATED -->
