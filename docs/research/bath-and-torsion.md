# From a microscopic bath and a connection action to two catalog relations

The coefficients in BE-11 and BE-17 depend on different physical choices.
For dephasing, the clock and system operator matter. For torsion, the
connection action and the definition of spin matter. Both claims admit
tests that fail even when the units agree.

## BE-11 · What sets the dephasing rate?

For [the bath question](https://github.com/danielsimonjr/Universal-Physics-Tensor/issues/928),
take an interaction picture with zero system Hamiltonian, a finite system
and a stream of uncorrelated two-level ancillas. Each ancilla arrives in
the first basis state, undergoes one unitary collision and leaves. This is
the repeated-interaction setting of
[Attal and Pautrat (2006), §§II.1 and IV.5, Theorem 22](https://arxiv.org/pdf/math-ph/0311002).
The following rational parametrization and error estimate specialize that
setting to a single kick. They require no thermal continuum.

Write Δt = u² with u positive. Let g have units of inverse square-root time.
The interaction angle is θ = 2 arctan(gu/2), so the real amplitudes are

$$
a=\frac{1-(gu/2)^2}{1+(gu/2)^2},\qquad
b=\frac{gu}{1+(gu/2)^2}.
$$

The angle is of order √Δt. Holding the interaction Hamiltonian fixed as
Δt shrinks would instead give an angle of order Δt. This distinction
determines whether a finite nonzero decay rate survives.

### Joint evolution and positivity

For a unitary system operator U, use the following matrix in the two
ancilla sectors.

$$
W=\begin{pmatrix}aI&-bU^\dagger\\bU&aI\end{pmatrix},\qquad
\rho_{\rm in}=\begin{pmatrix}\rho&0\\0&0\end{pmatrix}.
$$

In [Lindblad.lean](../../lean/Lindblad.lean), `branch_weights` proves
a² + b² = 1 and `rotation_isometry` proves W†W = I. A square isometry
in finite dimensions is unitary. The partial trace adds the two diagonal
blocks of WρᵢₙW†. The two Kraus operators aI and bU emerge from that
multiplication in `discard_branches`. Consequently

$$
\mathcal E_u(\rho) = a^2\rho + b^2 U\rho U^\dagger.
$$

`reduced_trace` establishes trace preservation. For any finite spectator
space, `spectator_action` verifies that the enlarged map acts on every
spectator block by the same system map. This includes the off-diagonal
blocks of entangled states. `spectator_positivity` proves that the enlarged
output is positive semidefinite by congruence of each Kraus term. Together
these give complete positivity. They do not require a separable input.

### Physical clock and iteration

`collision_generator` identifies the exact forward difference divided by
u² with the one-channel dissipator at coefficient
g²/(1 + g²u²/4)². Its limit is γ = g². The catalog relation
`be-11-master` follows when the *amplitude* depends linearly on the
parameter, g = g₀ λ/λ₀ with λ₀ > 0, and γ₀ = g₀². This choice cannot be
inferred from trace preservation, or from a spatial-separation model.

Choose U with eigenvalues +1 and −1, for instance the qubit Z operator.
Every within-sector matrix entry is unchanged. For a cross-sector entry,
`repeated_phase` gives the multiplier (1 − 2b²)ᴺ after N fresh collisions.
For any fixed horizon T with Nu² ≤ T and 2g²u² ≤ 1,
`bounded_time_dephasing` gives

$$
\left|(1-2b^2)^N-\exp(-2g^2 N u^2)\right|\leq 6g^4 T u^2.
$$

This is uniform on the physical time grid. Taking u² = t/N gives
convergence at any fixed t > 0. The **coherence decay rate is 2γ**.
The jump coefficient is γ. For a plus state the minus population tends
to (1 − exp(−2γt))/2, with initial slope γ.

Changing U to I leaves every state unchanged at any coupling
(`identity_control`). Reusing a single ancilla also changes the answer.
For a Bell state of the qubit and a spectator, two fresh steps multiply
the coherence by cos²(2θ). A retained ancilla gives cos(4θ) because the
joint rotations compose before the trace. The
[numerical controls](../../tests/formal/bath-and-torsion.test.ts) compare
both protocols by explicit 8 × 8 matrix multiplication. They also check
that the fixed-interaction clock loses its dephasing in the limit.

The result establishes a concrete positive coarse-graining for this
bath. Inferring a law for a continuous reservoir would require its
correlations, the initial state and justification for time-scale
separation and any secular approximation. No measurement outcome or
universal quadratic rate follows from this example.

## BE-17 · Which spin is proportional to torsion?

For [the connection question](https://github.com/danielsimonjr/Universal-Physics-Tensor/issues/929),
use an orthonormal frame with η = diag(+1,−1,−1,−1), and write εₐ = ηₐₐ.
The lowered connection difference K has output, derivative and input
slots in that order. Metric compatibility gives Kₐᵢᵦ = −Kᵦᵢₐ.
The torsion is the full antisymmetric difference
Qᵃᵢⱼ = εₐ(Kₐᵢⱼ − Kₐⱼᵢ), without a half factor. Use the curvature
ordering in [Trautman (2006), Eqs. 9–12 and 17](https://arxiv.org/pdf/gr-qc/0606062).
The target sign and spin normalization agree with Eqs. 24–25.

### What is varied

Fix the metric, coframe and matter fields and vary only the compatible
connection. In the scalar curvature, the Levi-Civita term is fixed.
The part linear in the Levi-Civita derivative of K contracts to a divergence
because the Levi-Civita connection preserves metric and volume. Use smooth
compactly supported variations in the interior, or impose boundary
conditions that make the variation of that divergence vanish. The pointwise
stationarity condition uses localization of arbitrary interior variations.
The curvature decomposition, boundary condition and localization are
physical and geometric inputs to the finite-dimensional proof.

For each independent skew variation V with $V_{pdq}=1$ and $V_{qdp}=-1$
(all indices lowered here, p ≠ q), define the spin component by
$\delta L_m[V]=-\epsilon_p\epsilon_q s^d{}_{pq}$ per unit invariant volume. This fixes the matter
convention, including the factor from varying the paired slots together.
Use gravitational density R/(2κ), where κ = 8πG/c⁴ is nonzero. Changing
the relative sign of the matter and gravitational terms changes the
source sign. No microscopic matter model is assumed for s.

### From curvature to the trace-adjusted source

The remaining curvature term follows by contracting the product of
two connection differences in the curvature two-form. In
[EinsteinCartan.lean](../../lean/EinsteinCartan.lean) it is
`curvatureProduct`.

$$
R_K=\sum_{a,b,c}\epsilon_a\epsilon_b\epsilon_c
  (K_{aac}K_{cbb}-K_{abc}K_{cab}).
$$

Write Aᵢ = Σₐ εₐ Kₐₐᵢ. By skew symmetry the first product sums to
−Σᵢ εᵢ Aᵢ² and tr(Q)ᵢ = Σₐ Qᵃᵢₐ = −Aᵢ. These are
`curvature_bulk` and `trace_of_torsion`. The variation `angular`
preserves metricity. `bulk_expansion` gives the exact quadratic expansion
in the perturbation parameter, and `curvature_variation` checks its
centered difference against the original contraction. Extracting the
coefficient in `angular_response` gives

$$
\delta R_K[V]=2\epsilon_p\epsilon_q
  (Q^d{}_{pq}+\delta^d_p\,\mathrm{tr}(Q)_q-\delta^d_q\,\mathrm{tr}(Q)_p).
$$

In `connection_stationarity` set the first variation of the combined
density to zero. The factor of two cancels against the gravitational
prefactor. Introduce $D(v)^d{}_{pq}=\delta^d_p v_q-\delta^d_q v_p$. The result is
Q + D(tr Q) = κ s. Contracting the first and last slots in four dimensions
gives tr Q = −κ tr s/2. The theorem `torsion_from_action` then yields

$$
Q = \kappa S,\qquad S=s+\tfrac12 D(\mathrm{tr}\,s).
$$

The [catalog unit dictionary](../planning/Unproven-Bridges-Lean-Feasibility.md#be-17--the-trace-in-the-torsion-equation)
uses Q/c and S/c and inverts the squared contraction only on the
nonnegative catalog domain. The bare current s can be used without the
correction when its trace vanishes. A pure trace current is a
counterexample to unconditional proportionality to s (`trace_control`).

The [independent variation check](../../tests/formal/bath-and-torsion.test.ts)
forms curvature from commutators of connection matrices, recovers each
spin component by a centered difference and checks all 64 torsion slots.
It rejects the bare current for a nonzero trace. This derivation is
specific to the stated action. It gives neither a metric evolution equation
nor a Newtonian limit.

## Reproducing the controls

From the project root, build and run the two modules and their numerical
controls.

```sh
lake build lean.Lindblad lean.EinsteinCartan
bun run build
bunx vitest run tests/formal/bath-and-torsion.test.ts tests/formal/model-controls.test.ts
```
