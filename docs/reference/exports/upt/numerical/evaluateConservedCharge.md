[Universal Physics Tensor Reference](../../index.md) / [numerical](index.md) / evaluateConservedCharge

# evaluateConservedCharge

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/numerical/killing.ts:362`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/numerical/killing.ts#L362)

**Usage**

```ts
evaluateConservedCharge(killingFn, momentumLower, x)
```

Evaluate the conserved charge Q = ξ^μ p_μ at point x along a geodesic.

## Import

```ts
import { evaluateConservedCharge } from 'universal-physics-tensor';
```

## Details

- Sign convention: raw contraction ξ^μ p_μ. For the time-translation Killing field in (−,+,+,+) signature, p_t < 0 for forward-time motion, so the physical energy of common usage is E = −Q (Carroll Eq. 8.30). Use `|ΔQ / Q|` for drift diagnostics to stay sign-agnostic.
- **Param:** killingFn - Factory returning ξ^μ(x) (upper index).
- **Param:** momentumLower - Co-momentum p_μ at the geodesic point (lower index).
- **Param:** x - Geodesic coordinate [t, r, θ, φ].
- **Returns:** Q = ξ^μ p_μ (dimensioned as energy if p is 4-momentum).

### TypeScript signatures

```ts
function evaluateConservedCharge(killingFn: KillingFn, momentumLower: Vec4, x: Vec4): number
```

## Examples

**In[1]:=**
```ts
import { evaluateConservedCharge } from 'universal-physics-tensor';
import { schwarzschildKillingT } from '../tests/fixtures/schwarzschild.js';

// Co-momentum p_μ at a geodesic snapshot (p_t < 0 for forward-time motion)
const pLower: [number, number, number, number] = [-8.988e16, 0, 0, 0];
const x: [number, number, number, number] = [0, 1e7, Math.PI / 2, 0];

const Q = evaluateConservedCharge(schwarzschildKillingT, pLower, x);
// Q = ξ^t · p_t = 1 · p_t = p_t (energy with sign from metric)
// Physical energy E = −Q (Carroll sign convention for (−,+,+,+))
```
*Not executed during generation.*

## See Also

[`checkKillingEquation`](checkKillingEquation.md) · [`ChristoffelAccess`](ChristoffelAccess.md) · [`ChristoffelAtFn`](ChristoffelAtFn.md) · [`KillingEquationCheck`](KillingEquationCheck.md) · [`KillingEquationOptions`](KillingEquationOptions.md) · [`KillingFn`](KillingFn.md)

## Reference

- [Public API index](../../../API.md)
- [numerical category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/numerical/killing.ts#L362`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/numerical/killing.ts#L362)

<!-- END GENERATED -->
