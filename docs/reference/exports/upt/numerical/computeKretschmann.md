[Universal Physics Tensor Reference](../../index.md) / [numerical](index.md) / computeKretschmann

# computeKretschmann

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/numerical/kretschmann.ts:92`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/numerical/kretschmann.ts#L92)

**Usage**

```ts
computeKretschmann(riemannLower, metricInverse)
```

Kretschmann invariant K = R_{ρσμν} R^{ρσμν}.

## Import

```ts
import { computeKretschmann } from 'universal-physics-tensor';
```

## Details

- Algorithm:   1. Raise all four indices on the second Riemann factor:      R^{ρσμν} = g^{ρα} g^{σβ} g^{μγ} g^{νδ} R_{αβγδ}      — factored as four successive single-index raisings (see below).   2. Contract:      K = Σ_{ρσμν} R_{ρσμν} · R^{ρσμν}
- **Factored raising (exact, input-shape-agnostic).** The naive raise is a rank-8 contraction, O(4⁸). Because the four metric factors each touch a single Riemann index, the sum factors exactly:
- T1^ρ_{βγδ}  = g^{ρα} R_{αβγδ}        (axis-0 raise, 4⁵ = 1024 mult-adds)   T2^{ρσ}_{γδ} = g^{σβ} T1^ρ_{βγδ}     (axis-1 raise, 1024)   T3^{ρσμ}_δ  = g^{μγ} T2^{ρσ}_{γδ}    (axis-2 raise, 1024)   R^{ρσμν}    = g^{νδ} T3^{ρσμ}_δ      (axis-3 raise, 1024)
- This is a pure reassociation of the quadruple sum — mathematically identical for ARBITRARY (even non-antisymmetric) `riemannLower` input, which matters because the FD-built Riemann is only approximately antisymmetric.
- **Rejected alternative — symmetry pair-iteration.** Under EXACT Riemann antisymmetry (R_{ρσμν} = −R_{σρμν} = −R_{ρσνμ}) all components with ρ = σ or μ = ν vanish and the survivors come in sign-pairs, so the contraction collapses to the 6×6 independent index PAIRS:
- K = 4 · Σ_{ρ<σ} Σ_{μ<ν} R_{ρσμν} R^{ρσμν}
- (each unordered pair contributes 4 ordered combinations whose sign factors square away: (−1)·(−1) = +1). That formula is NOT identical to the full sum for arbitrary input — the FD pipeline produces small antisymmetry violations — so it was rejected in favour of the factored raise, which needs no input-symmetry assumption.
- **Param:** riemannLower - R_{ρσμν}: all-lower Riemann tensor, shape [4][4][4][4].
Obtain by lowering R^ρ_{σμν} via g_{ρα}: R_{αβγδ} = g_{αρ} R^ρ_{βγδ}.
- **Param:** metricInverse - g^{αβ}: inverse metric. Either nested `number[][]`
(shape [4][4]) or row-major `Float64Array(16)` with `flat[mu*4 + nu]`
(the v0.9.0 fixture layout). Normalized ONCE at entry — O-4 widening,
non-breaking for existing nested callers.
- **Returns:** K, a scalar. Dimension [L⁻⁴] (Riemann is [L⁻²] per F8/I3 convention).

## TypeScript Signatures

```ts
function computeKretschmann(riemannLower: number[][][][], metricInverse: number[][] | Float64Array): number
```

## Examples

**In[1]:=**
```ts
import { computeKretschmann, G_SI, C_SI } from 'universal-physics-tensor';
import {
  schwarzschildGFn,
  schwarzschildGInverseFn,
  schwarzschildRs,
} from '../tests/fixtures/schwarzschild.js';
import { riemannLowerAt } from '../src/numerical/curvature-lowering-helpers.js';
import { MathTSEngine } from '../src/numerical/mathts-engine.js';

const M = 1.989e30;
const r_s = schwarzschildRs(M);
const r = 5 * r_s;
const x: [number, number, number, number] = [0, r, Math.PI / 2, 0];

const engine = new MathTSEngine();
const rLower = riemannLowerAt(x, schwarzschildGFn(M), schwarzschildGInverseFn(M), 4, engine);
const gInv = schwarzschildGInverseFn(M)(x); // Float64Array(16) — accepted directly
const K = computeKretschmann(rLower, gInv);

// Schwarzschild closed-form: K = 48 G² M² / (c⁴ r⁶)
const K_analytic = 48 * G_SI**2 * M**2 / (C_SI**4 * r**6);
// |K - K_analytic| / K_analytic < 1e-4
```
*Not executed during generation.*

## See Also

[`bianchiResidual`](bianchiResidual.md) · [`checkKillingEquation`](checkKillingEquation.md) · [`ChristoffelAccess`](ChristoffelAccess.md) · [`ChristoffelAtFn`](ChristoffelAtFn.md) · [`CovariantEikonalInputs`](CovariantEikonalInputs.md) · [`CovariantEikonalResult`](CovariantEikonalResult.md)

## Reference

- [Public API index](../../../API.md)
- [numerical category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/numerical/kretschmann.ts#L92`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/numerical/kretschmann.ts#L92)

<!-- END GENERATED -->
