# Unproven catalog bridges: Lean feasibility

Use this feasibility analysis to distinguish a mathematical component from its physical parent. Read each target alongside its assumptions, negative control, missing primitive and source reference. The [manifest](../../formal/lean/manifest.json) and [Lean files](../../lean/) determine exact coverage. [Run the verification procedure](../../WORKFLOWS.md#checking-the-verification-pilot) to check the declaration, dependency pins and executed audit.

For example, the BE-42 dictionary equates two temperature expressions under a specified acceleration. Dimensional reasoning leaves C in T = C ℏ c³ / (G M k_B) free. A physical derivation requires surface gravity and the KMS condition. Assuming both factors simply repeats the dictionary. See PhysJS #53 (`docs/feasibility/be-42.md`) and the [gap analysis](Bridge-Gap-Inference.md).

Related sources include the [Lean design](../design/roadmap-lean-proven-bridges.md), [coverage rules](Catalog-FormalRef-Design-Note.md), [library search](../research/phase-4-formalref-scoping.md) and [dimensional audit](../research/Bridge-Equation-Dimensional-Audit.md).

## Verification pilot for [#903](https://github.com/danielsimonjr/Universal-Physics-Tensor/issues/903)

### P0 claim inventory

Use the [catalog](../../data/bridge-catalog.json) entry with numeric id N for the equation,
context and references of `be-N`. Join by that key to the [manifest](../../formal/lean/manifest.json)
and the [gap analysis](Bridge-Gap-Inference.md). Read each declaration below in the local
`PhysJS` namespace. The older PhysJS links and baseline below are historical. This is a
scope review only. Leave unrecorded model ids, conventions and assumptions unknown.

| Catalog key | Mathematical target to reuse | Separate physical obligation |
|---|---|---|
| `be-58` | [JohnsonNyquist.tendsto_classical](../../lean/JohnsonNyquist.lean), limit of the defined one-sided spectrum as ω → 0⁺, for real R, ℏ, k_B, T with k_B T > 0 and ℏ ≠ 0. The limit is 4 k_B T R. | Derive the equilibrium fluctuation–dissipation parent and justify the spectral convention. Distinguish the ω argument from density per Hz and check the conversion before interpreting the result. |
| `be-61` | [Sommerfeld.integral_eq](../../lean/Sommerfeld.lean), coefficient integral π²/3 over the entire real line. The positive half gives π²/6. | Derive the transport model linking that integral to the Lorenz number. |
| `be-11` | [Lindblad.preserve](../../lean/Lindblad.lean), the derivative under a single finite matrix generator has zero trace and is Hermitian for Hermitian H and ρ. | Justify Born–Markov coarse-graining and the catalog rate law. |
| `be-17` | [EinsteinCartan.inversion](../../lean/EinsteinCartan.lean), S·S = T·T/κ² given κ ≠ 0 and Tᵢ = κ Sᵢ for every component. | Derive the field relation and its normalization. Dimensional homogeneity leaves C in T = C κ S free. |

**Independent physical checks for the catalog targets**

- **`be-58`.** For an equilibrium resistor with R, T, ℏ, k_B positive, interpret the
  encoded spectrum as the one-sided thermal contribution per Hz at ω = 2πf. The
  symmetrized quantum spectrum also contains zero-point noise. For variance integrated
  against dω, divide the per-Hz density by 2π. Integration against dω/(2π) already
  accounts for that factor. At 300 K and 1 kΩ the classical result is
  1.6567788 × 10⁻¹⁷ V²/Hz. Replacing exp(x) − 1 by exp(x) + 1 gives zero in the
  limit, a discriminating check only for R ≠ 0. See [Nyquist](https://doi.org/10.1103/PhysRev.32.110)
  and [Clerk et al., appendix D.3](https://arxiv.org/pdf/0810.4729).
- **`be-61`.** [Sommerfeld’s free-electron calculation](https://doi.org/10.1007/BF01391052)
  motivates the low-temperature limit for degenerate carriers with elastic scattering
  and a smooth transport function near the chemical potential. Use the electronic
  thermal conductivity at zero electric current. Multiplying the dimensionless
  integral by (k_B/e)² gives 2.44300451 × 10⁻⁸ W Ω K⁻². Adding phonon heat conduction
  at fixed electrical conductivity changes the measured ratio without changing the integral.
- **`be-11`.** With H = 0, L = |0⟩⟨1|, ρ = |1⟩⟨1| and γ = −1, the derivative
  diag(−1, 1) passes both checks but drives the first population negative immediately.
  Require ℏ > 0 and nonnegative rates in the diagonal dissipator for the
  [Gorini–Kossakowski–Sudarshan](https://doi.org/10.1063/1.522979) and
  [Lindblad](https://doi.org/10.1007/BF01608499) semigroup interpretation. A microscopic
  derivation must specify the bath, coupling, time scales and secular approximation
  or its alternative. The generator properties alone establish neither a λ² rate
  nor measurement collapse.
- **`be-17`.** The Lean dot product sums squares of real components. A Lorentzian
  contraction would require a metric. [Trautman, equations 24–25](https://arxiv.org/pdf/gr-qc/0606062)
  includes spin traces in the solution for torsion. In those conventions, taking
  only s¹₁₂ = 1 and s¹₂₁ = −1 gives Q¹₁₂ = 4π where bare proportionality predicts
  8π. Specify a trace-free spin source or absorb the traces into a defined source
  and check signs and units before identifying the catalog tensors.

**Atlas controls.** Match [the oscillator records](../../src/atlas/oscillators/bridges-exact.ts)
to [OscillatorDictionary](../../lean/OscillatorDictionary.lean). For `ab-spring-lc`
and `ab-damped-rlc`, reuse `SpringLc.time_rescale_equationOfMotion` and
`DampedRlc.time_rescale_equationOfMotion` respectively. The equivalence concerns smooth
unforced trajectories under q(t) = β x(ω_target t / ω_source), β ≠ 0, L,C > 0.
Keep the lossless restriction for spring → LC. For damped spring → RLC require matched
damping ratios and keep the atlas restriction b,R > 0 even though Lean admits R = 0.

For m,k > 0 write α = 1/(√(LC) √(k/m)). Differentiation gives current
i(t) = βα x′(αt). Substitution into the series circuit equation requires R/L = α b/m.
In SI with m = L = 1, k = 4, C = 1/16 and b = 1, α = 2 requires R = 2.
Setting R = 1 instead matches the unscaled decay coefficients but gives damping
ratios 1/4 and 1/8. Matching trajectories does not identify their energies.

For `ab-pendulum-linear` → `ab-spring-lc`, use turning amplitude 0 < θ₀ ≤ 0.5 rad,
linear period T₀ > 0 and source times 0 ≤ t < 4T₀/θ₀². Zero amplitude requires
a separate limit since the equilibrium trajectory has no fundamental period.
Divide both periods and the time cutoff by α on the circuit clock. The relative error
δ = T/T₀ − 1 survives this scaling with transport constant 1. Independent midpoint
quadrature of (2/π) ∫₀^{π/2} du / √(1 − sin²(θ₀/2) sin² u) gives
δ ≈ 0.0158525311 at 0.5 rad, exceeding the leading term 0.015625. The 16T₀ cutoff
approximates the quarter-cycle drift time T₀(1 + δ)/(4δ) ≈ 16.02035T₀ there.
The relative period bound gives no uniform trajectory bound.

**Proposal only.** Select `IC-erasure-energy--photon-energy--nu` from the committed
[`upt discover --derive --source=both` snapshot](../../tests/cli/golden/discover-derive.txt).
Use [CE-landauer](../../src/canonical/entries/thermo-nuclear-cosmo.ts) at the isothermal,
quasi-static one-bit bound and [CE-planck-einstein](../../src/canonical/entries/atomic.ts).
For real T ≥ 0 in kelvin and positive k_B and h in SI, **if** those energies coincide,
ν = k_B T ln(2)/h in Hz. A common physical system realizing the identification is
unspecified. Neither the sample value nor the alternate route via `be-16` establishes
photon emission. Retain the novelty and literature review gate before promotion.

[Landauer’s bound](https://doi.org/10.1147/rd.53.0183) concerns average heat
delivered to the bath for resetting an unbiased bit initially independent of it.
Equality is an ideal reversible limit. [Reeb and Wolf](https://arxiv.org/pdf/1306.4352)
derive finite-reservoir corrections. [Bérut et al.](https://doi.org/10.1038/nature10872)
measure dissipation in a colloidal memory without requiring a single radiative mode.
At 300 K the bound is 2.870978885 × 10⁻²¹ J. Assigning all of that energy to
[one photon](https://doi.org/10.1002/andp.19053220607) yields 4.332853139 THz.
Two photons at half that frequency give the same total energy. Energy conservation
alone cannot select a channel. T = 0 gives ν = 0 algebraically and supplies no
positive-frequency photon witness.

### Verification workflow and controls

The [implementation of the pilot](https://github.com/danielsimonjr/Universal-Physics-Tensor/pull/908) follows the [conditional proof and scientific review](https://github.com/danielsimonjr/Universal-Physics-Tensor/pull/907). Inspect the tasks with `upt atlas --verification --json`. The reviewed claim, prerequisite versions and dependency pins determine when a new review is required.

| Step | Dependency and acceptance check |
|---|---|
| Define the claim | Bind observables, domains, model maps and units. Keep missing context unknown. Equal dimensions cannot identify the energies. |
| Generate the proposition | [Emit the target](../../src/atlas/proof-target.ts) with the explicit energy equality. Reject missing premises and known-law restatements. |
| Order obligations | Separate mathematical dependencies, physical premises and imports. Reject cycles. Changing the shared time map invalidates both oscillator controls. |
| Compose | Carry [relative period error with K = 1](../../src/atlas/oscillators/norm-transport.ts), the amplitude restriction and the [mapped time horizon](../../src/atlas/oscillators/bridges-limits.ts). Refuse unsupported norms and incompatible regimes. |
| Verify and review | Check the exact declaration and its dependencies against a completed Lake build and axiom audit. Retain the physical review separately. |

See [the four physical parent questions](https://github.com/danielsimonjr/Universal-Physics-Tensor/issues/915) and [separate formalization projects](https://github.com/danielsimonjr/Universal-Physics-Tensor/issues/916) for the scientific work outside the pilot. An assumption of equal energies still gives no emission mechanism. The [PE-1 adjudication](../research/proposed-equations-adjudication.md) explains the rejection.

## Physical assumptions behind the component proofs

These [parent questions](https://github.com/danielsimonjr/Universal-Physics-Tensor/issues/915)
have different starting laws. Read the declarations below alongside the
[component inventory](#p0-claim-inventory) and the [formal manifest](../../formal/lean/manifest.json).
Use `upt atlas --verification --json` to see which physical premises remain separate
from each component. The [model controls](../../tests/formal/model-controls.test.ts)
check consequences of these assumptions independently of the Lean implementation.
None of the controls establishes that a particular experiment realizes the model.

### BE-58 · voltage noise in equilibrium

Take a passive, linear Ohmic port with positive resistance R at T > 0.
For a stationary voltage use the ordered spectrum
`S(ω) = ∫ exp(iωt) ⟨V(t)V(0)⟩ dt`. Its variance measure is
`S(ω) dω/(2π)`. At positive ω let `a = S(ω)` and `b = S(−ω)`.
In this sign convention the port emits into a detector at rate proportional to b.
Two inputs determine b.

1. In the energy basis, the pair of transitions between levels separated by ℏω
   has the same squared voltage matrix element in both directions. The ratio of
   Gibbs weights is `exp(ℏω/(k_B T))`. Hence `a = exp(ℏω/(k_B T)) b`
   by detailed balance.
2. A weak current drive couples to flux Φ, with `V = dΦ/dt`.
   The retarded response gives `Re Z(ω) = ω Im χ_ΦΦ(ω)` and
   `S_ΦΦ(ω) − S_ΦΦ(−ω) = 2ℏ Im χ_ΦΦ(ω)`.
   Multiplying the latter by ω² yields `a − b = 2ℏω R`.
   See [Callen and Welton (1951)](https://doi.org/10.1103/PhysRev.83.34) and
   [Clerk et al. (2010), D36–D41](https://arxiv.org/pdf/0810.4729).

[JohnsonNyquist.emission_of_balance](../../lean/JohnsonNyquist.lean)
solves these simultaneous spectral constraints. The one-sided thermal spectrum
per Hz at `ω = 2πf` is
`2b = 4Rℏω/(exp(ℏω/(k_B T)) − 1)`. The full one-sided symmetrized spectrum
is `a+b`, higher by `2Rℏω`. A density per radian per second requires dividing
the per-Hz value by 2π. `passive_pair` provides a positive witness and
distinguishes the full spectrum. `equilibrium_classical` invokes
`tendsto_classical` and `wrong_dictionary_plus_one`. The Gibbs sum in the
model controls checks the occupation independently of the closed form.

**Remaining primitive.** Derive the ordered spectral measures and the
commutator identity from a thermal state and a causal impedance in a common
operator model. The algebra above takes these two spectral laws as hypotheses.
It does not extend a flat resistance to infinite bandwidth.

### BE-61 · the electronic open-circuit Lorenz number

Use the elastic, degenerate, zero-field model of
[Sommerfeld (1928)](https://doi.org/10.1007/BF01391052) in the transport
moment convention of [Mahan and Sofo (1996)](https://doi.org/10.1073/pnas.93.15.7436).
Along one principal axis let `Σ(E)` include the density of states, squared
velocity and transport lifetime. The same channel must carry charge and heat.
Take `x = (E−μ)/(k_B T)`, `w(x) = exp(x)/(1+exp(x))²`, and
`mₙ(T) = ∫ xⁿ w(x) Σ(μ + k_B T x) dx` over the real line, extending
Σ by zero outside its band. Assume μ is in the band interior, Σ continuous
there with `Σ(μ) = A > 0`, and a common integrable majorant for the three
integrands. A bounded Σ suffices since `w(x) ≤ exp(−|x|)`. These assumptions
exclude singular scattering at μ and a moving band edge on the thermal scale.

The zeroth weight integrates to one by the primitive `1/(1+exp(−x))`.
The first weighted moment vanishes by oddness. Dominated convergence
then gives the reduced limits `A, 0, A ∫ x² w(x) dx`.
In [KelvinRelation](../../lean/KelvinRelation.lean) use signed charge e,
`L₁₁ = e² m₀ T`, `L₁₂ = L₂₁ = e k_B m₁ T²` and `L₂₂ = k_B² m₂ T³`.
For a unit temperature gradient set the charge current to zero.
[Sommerfeld.open_circuit](../../lean/Sommerfeld.lean) uses
`open_circuit_seebeck` to eliminate the compensating field. The electronic
conductivity is minus the resulting heat current and `σ = e² m₀`. Thus

```text
κₑ/(σT) = (k_B/e)² [m₂/m₀ − (m₁/m₀)²] → (π²/3)(k_B/e)².
```

`degenerate_limit` takes the three moment limits as input and uses
`integral_eq` for the coefficient. A flat channel realizes the limits.
Two equally weighted transport energies at x = 0 and 2 yield `(1,1,2)`,
so setting the field to zero would double the ratio (`moment_controls`).
The numerical control integrates a smooth asymmetric channel. A phonon
contribution to κ is outside the calculation.

**Remaining primitive.** Formalize the linearized elastic Boltzmann response
that gives this common transport distribution, then discharge the three
moment hypotheses by the domination argument. The density-of-states
identities in [FermiSea](../../lean/FermiSea.lean) alone fix no lifetime.

### BE-11 · a microscopic source of a quadratic dephasing rate

Use the repeated-interaction limit of
[Attal and Pautrat (2006), §IV.5](https://arxiv.org/pdf/math-ph/0311002).
Work in the interaction picture with a two-level system, a fresh uncorrelated
ancilla in `|0⟩` every step and a unitary kick U. Take `U = diag(1,−1)` for
dephasing. A general unitary kick need not dephase in this basis.
Let `u = √Δt`, `g = g₀ λ/λ₀` with λ₀ nonzero, and
`θ = 2 atan(g u/2)`. The scaling is part of the microscopic model. A bounded
interaction acting for Δt would give an angle of order Δt and zero limiting
jump rate in this construction.

The joint block matrix `[[a I, −b U†], [b U, a I]]` with `a = cos θ`,
`b = sin θ` is unitary by block multiplication. Discard the ancilla after
each collision. Its orthogonal outcomes give
`ρ′ = a²ρ + b²UρU†`. This is a convex mixture of unitary channels, so
positivity also holds with an untouched spectator system. A reset makes
successive steps independent. Using the same ancilla again would retain
correlations and invalidate this update.

In [Lindblad](../../lean/Lindblad.lean), `branch_weights` normalizes the rational
rotation amplitudes. For expectations x and y in ρ and UρU†,
`collision_difference` and `collision_limit` give
`(⟨O⟩′−⟨O⟩)/Δt → g²(y−x)`. By `kick_generator` this is the action of the
one-channel dissipator with zero Hamiltonian. `coupling_rate` gives
`γ = γ₀(λ/λ₀)²` with `γ₀ = g₀²`. The off-diagonal element decays at **2γ**
for this normalization of U. Here γ is the GKSL jump coefficient of
`be-11-master`. The spatial-separation ratio in `be-11-zurek` describes a
different model. Use λ₀ > 0 when calling the catalog.
For an initial plus state, the minus population has initial slope γ. A negative rate would make it negative despite the
trace and Hermiticity checks. `population_control` and the rotation replay
test both signs.

**Remaining primitive.** Connect the joint unitary and partial trace to
the expectation update in Lean, prove complete positivity and establish
convergence of the iterated channel on bounded times. Scalar checks alone
prove none of these properties. The one-step generator limit assumes the two
orthogonal branches. A continuous reservoir would additionally require a
bath correlation function, separation of correlation and relaxation times,
and a justified secular or other positive coarse-graining. The collision
model implies neither a universal rate law nor a measurement outcome.

### BE-17 · the trace in the torsion equation

Adopt [Trautman (2006), equations 24–25](https://arxiv.org/pdf/gr-qc/0606062)
with signature (+,−,−,−), metric-compatible connection, full torsion Q
and antisymmetry in the last two indices. Use the sign and source
normalization of equation 24. Restore `κ = 8πG/c⁴` from
[Einstein.kappa](../../lean/Einstein.lean). With `x⁰ = ct`, measure Q in
inverse metres and spin current s in J/m² (c times angular momentum per
volume in the time component). A convention using half the torsion
requires a corresponding rescaling. Antisymmetry is a physical condition.
The algebraic elimination works even without it.

Write `tr(Q)ᵢ = Σₐ Qᵃᵢₐ` and `D(v)ᵃᵢⱼ = δᵃᵢ vⱼ − δᵃⱼ vᵢ`.
The algebraic field equation reads `Q + D(tr Q) = κ s`. In four dimensions
`tr(D(v)) = −3v`, so contraction gives `tr Q = −κ tr s/2`.
Substitution gives `Q = κ S` for **S = s + D(tr s)/2**. This is the
source to use in the catalog inversion. The bare current suffices if
its trace vanishes.

[EinsteinCartan.solve_cartan](../../lean/EinsteinCartan.lean) derives this
relation. `weighted_inversion` applies it to weighted components. In an
orthonormal frame take all triples with weight `ηₐₐ ηᵢᵢ ηⱼⱼ` to recover a
Lorentzian contraction. Unit weights reproduce the sum of squares used by
`inversion`. The contraction can have either sign.

**Catalog dictionary.** In [the quantity registry](../../data/quantities.json),
`torsion-contraction-scalar` has units s²/m⁴, while the geometric contraction
Q·Q has units 1/m². To use this convention pass `(Q·Q)/c²`, with
`einstein-coupling-prefactor-squared = 1/κ²`. The result is
`(S·S)/c²` in (kg/(m s))², the squared angular-momentum density.
In particular the catalog tensors correspond to Q/c and S/c in this
dictionary. Restrict the catalog input to nonnegative contraction.
Substituting the raw geometric value or discarding a minus sign is invalid.

At κ = 1, `Q = D(v)` and `s = −2D(v)` for constant v = 1
obey the field equation but violate bare proportionality (`trace_control`).
The model test checks the separate single-component example in the pilot.

**Remaining primitive.** Derive the algebraic Cartan equation by varying
the metric-compatible connection with the chosen matter spin convention.
No variational principle, metric evolution or Newtonian limit follows from
the contraction.

## Four feasibility findings for independent derivations

The [derivation questions](https://github.com/danielsimonjr/Universal-Physics-Tensor/issues/916)
concern the numerical coefficients, their domains and, for gravity and
superconductivity, the order of the approximation. The stages below can be
reviewed separately. The [coefficient checks](../../tests/formal/model-controls.test.ts)
use different representations from the catalog and include a failure case
for each. Numerical agreement establishes no new formal reference.

### BE-52 · eccentric timelike motion

**Target.** Outside a spherical, nonrotating mass M, set `m = GM/c²`.
For a bound equatorial timelike test orbit let `r = mp/(1+e cos χ)`,
where p is dimensionless, `0 < e < 1`, `p > 6+2e`, and the semimajor
axis defined by the two turning radii is `a = mp/(1−e²)`. Then at fixed e

```text
Δφ = ∫₀²π [(1−(6+2e cos χ)/p)^(−1/2) − 1] dχ
   = 6π/p + O(p⁻²) = 6πGM/[a(1−e²)c²] + O(p⁻²).
```

Use [Einstein (1915), pp. 831–839](https://inspirehep.net/literature/42609)
for the leading advance and [Barack and Sago (2010), Eq. 2.7](https://arxiv.org/pdf/1002.2386)
for the unperturbed geodesic, with no self-force correction. At e = 0
there is no distinguished perihelion. Interpret the leading term only
as a limit of mildly eccentric motion. The catalog enforces the additional
cut `a(1−e) ≥ 20m`. This cut does not turn the leading term into an exact result.

1. **Perturbation lemma.** Start with the displayed integral. For
   `0 ≤ z ≤ zₘₐₓ = (6+2e)/p < 1`, bound the remainder after `1 + z/2`
   by `3z²/[8(1−zₘₐₓ)^(5/2)]` using the second derivative. The cosine term
   integrates to zero. The resulting error is at most
   `(3π/4) zₘₐₓ²/(1−zₘₐₓ)^(5/2)`. This is a bounded real-analysis task.
2. **Geodesic reduction.** In geometrized units use the timelike potential
   [SchwarzschildCircularOrbits.V](../../lean/SchwarzschildCircularOrbits.lean).
   Establish the radial first integral and `dφ/dτ = ℓ/r²` from the exterior
   metric, eliminate energy and ℓ at the turning radii, then prove the
   anomaly change of variable including its endpoint limits. Circular-orbit
   stability alone supplies no radial-period formula. This is the missing
   relativistic prerequisite for applying stage 1.

**Control.** Removing relativistic curvature from the Binet equation
leaves `u″ + u = GM/h²` for reciprocal radius u and specific angular
momentum h. This gives zero advance. The integral replay also distinguishes
the exact result from the leading approximation at p = 30 and rejects
the catalog call at p = 10 for e = 0.4.

### BE-56 · ideal conducting planes

**Target.** [Casimir (1948), Proc. K. Ned. Akad. Wet. 51, 793–795](https://inspirehep.net/literature/24990)
and [Milton (1999), §§2.1 and 2.5](https://arxiv.org/pdf/hep-th/9901011)
treat the attractive normal pressure. Take infinite parallel perfect
conductors at separation d > 0 in vacuum at zero temperature, with
vanishing tangential electric field and normal magnetic field.
For each transverse wave vector k, the frequencies are
`c √(|k|²+(nπ/d)²)`. Count two polarizations for n ≥ 1 and one for n = 0.
The desired signed pressure is `−π²ℏc/(240 d⁴)`.

1. **Regulated energy.** Justify the TE and TM count from the boundary
   problem. Apply the exponential cutoff `exp(−sω/c)`, s > 0, to
   each `ℏω/2` and integrate transverse modes against `d²k/(2π)²`.
   Sum the geometric series and subtract the same-width free-space
   volume term with the same cutoff. This gives the energy per area
   `(ℏc/2π) ∂²_s [(1/2 + 1/(exp(πs/d)−1))/s − d/(πs²)]`.
   Absolute convergence and domination of two derivatives for s bounded
   away from zero are needed for these exchanges.
2. **Remove the cutoff.** Prove the bracket extends analytically to s = 0
   with series `π/(12d) − π³s²/(720d³) + O(s⁴)`. Control derivatives
   of the remainder before taking the limit. The finite energy per area
   is `−π²ℏc/(720d³)`. Its negative separation derivative gives the target.
   An independent route uses the convergent stress integral
   `−(ℏc/π²) ∫₀^∞ k³/(exp(2dk)−1) dk`. The positive Bose-series
   strategy in [ThermalConductanceQuantum](../../lean/ThermalConductanceQuantum.lean)
   is reusable with a different moment. Neither a scalar zeta value nor
   the derivative alone establishes the electromagnetic subtraction.

**Control.** A single Dirichlet scalar has half the pressure. Compare that
value with quadrature of the stress integral. Surface roughness, thermal
modes, dispersive materials and curved boundaries require distinct calculations.

### BE-57 · the wedge and detector statements

**Target.** In the Minkowski vacuum, take the right wedge and a future
uniformly accelerated orbit with proper acceleration a > 0. Its boost
rapidity is `aτ/c` in proper time τ. A wedge KMS strip of rapidity
width 2π corresponds to imaginary proper time `ℏ/(k_B T) = 2πc/a`,
so `T = ℏa/(2πck_B)`. See
[Bisognano and Wichmann (1975)](https://doi.org/10.1063/1.522605)
for the wedge and [Unruh (1976)](https://doi.org/10.1103/PhysRevD.14.870)
for the observer. [HawkingUnruh.dictionary](../../lean/HawkingUnruh.lean)
only compares two postulated temperatures at a selected acceleration.

1. **Scalar-field reduction.** Restrict the massless scalar two-point
   function in four spacetime dimensions to the hyperbola
   `(ct,x) = (c²/a)(sinh(aτ/c), cosh(aτ/c))`. For the dimensionless
   time difference z the ordered kernel is proportional to
   `−1/sinh²((z−i0)/2)`. Prove analyticity in the open lower strip
   `−2π < Im z < 0` and identify the opposite boundary value with
   the reversed ordering, including the distributional prescription.
2. **Detector consequence.** For stationary long-time coupling and
   positive gap E, justify the Fourier contour shift and obtain
   `Γ↑/Γ↓ = exp(−2π c E/(ℏa))` where the downward rate is nonzero.
   Compare [Crispino, Higuchi and Matsas (2008), Eq. 3.40](https://arxiv.org/pdf/0710.5373).
   The test integrates along `Im z = −1` and rejects a doubled temperature.
3. **Full wedge.** Lifting a two-point result to all wedge observables
   needs a local field algebra, a vacuum representation and modular
   boost flow. Treat this as a separate research problem. Lorentz boosts
   alone provide the trajectory and no thermal state.

**Control.** A putative strip of width 4π has an interior pole at
`z = −2πi` despite matching periodic endpoint values. Periodicity alone
cannot certify the KMS property.

### BE-62 · eliminating the pairing strength

**Target.** Use an isotropic s-wave gap, a constant density of states per
spin, an attractive constant pairing interaction in an energy shell of
half-width Ω and a common dimensionless coupling g > 0. Compare the zero
temperature and linearized transition equations of
[Bardeen, Cooper and Schrieffer (1957)](https://doi.org/10.1103/PhysRev.108.1175).
With `X = Ω/(2 k_B T_c)`, both equations use the same cutoff and read

```text
1/g = ∫₀^Ω dξ / √(ξ² + Δ(0)²) = asinh(Ω/Δ(0)),
1/g = I(X) = ∫₀^X tanh(x)/x dx,
2Δ(0)/(k_B T_c) = 4X/sinh(I(X)) → 2π exp(−γ)  as g → 0⁺.
```

1. **Integral constant.** Prove
   `I(X) − log X → log(4 exp(γ)/π)`. Set t = 2x and split
   `tanh(t/2) = 1 − exp(−t) − exp(−t) tanh(t/2)`.
   After subtraction of `log(2X)` the first integral tends to Euler's
   constant by integration by parts. The residual integral over t > 0
   of `exp(−t) tanh(t/2)/t` is `log(π/2)`. A route to the missing
   lemma pairs successive exponential differences, applies Frullani's
   integral and takes the Wallis product. Compare
   [Hainzl and Seiringer (2008), proof of Eq. 37](https://arxiv.org/pdf/0801.4159).
2. **Root and limit.** Show I increases from zero to infinity. The
   common positive solution has `X → ∞` and `Ω/Δ(0) = sinh(I(X))`.
   Combine the asymptotic with this equation. The pairing model itself
   requires a separate reduction to the constant interaction kernel.
   [BcsJump.heat_jump](../../lean/BcsJump.lean) concerns a heat-capacity
   discontinuity and supplies neither gap equation.

**Control.** Integrate the finite-cutoff kernel and solve for the ratio.
At X = 1 the ratio differs from the weak-coupling limit. At X = 10⁴
it tests the sign of γ, the factor of two and the use of a common
coupling. A finite-cutoff equality to 3.528 is not the target.

## Historical baseline

The following assessments refer to PhysJS `57a9ecbc851952d539882400a7176926d2990d34`, toolchain `leanprover/lean4:v4.34.1`, Mathlib `v4.34.1` and Physlib `af484f78ee0701290595f8bf892b157b10d64940`. These pins identify the sources inspected for this study. For a different checkout use its manifest, dependency lockfile and CI evidence.

A checked statement requires an executed build without `sorry` and an axiom audit allowing only `propext`, `Classical.choice` and `Quot.sound`. The kind and `covers` fields distinguish properties, reductions, limits, derivation steps and cross-checks. When a cross-check mentions two identifiers, the partner receives no second key merely by being named.

**References nested in other statements**

| Id | Where it already appears | What a standalone proof would add |
|---|---|---|
| BE-20 | Nested `PhysJS.Einstein.vacuum_density` on `be-13`: `T_μν = −ρ c² g_μν` rearranges to `ρ = c² Λ / (8π G)`. The opposite sign fails | The density itself is proved. The new statement is the one-line corollary that this `ρ` reproduces the `Λ c² / 3` term of Physlib's `FirstOrderFriedmann`. A `be-20` key is withheld by the design note |
| BE-54 | Named by `PhysJS.QuantumBounce.dictionary`, the catalog `formalRef` on `be-19`: the polynomials match at `σ = −ρ_c/2`, both tend to `(8πG/3)ρ + Λ/3`, and `σ = +ρ_c/2` fails. The covers line already says `σ < 0` is not a physical brane. BE-54 does not get a second key for that cross-check | The physical branch `σ > 0`: the correction is `ρ/(2σ)`, so `H²` lies strictly above the Friedmann value, and the `c²` dictionary onto Physlib's Friedmann equation. The limit `σ → ∞` is already the `be-19` reference |
| BE-57 | Named by `PhysJS.HawkingUnruh.dictionary`, the catalog `formalRef` on `be-42`: `T_U(a) = ℏ a / (2π c k_B)` and `T_U(c⁴/(4GM)) = T_H(M)`. `T_U(c⁴/(2GM))` fails. BE-57 does not get a second key for that cross-check | The temperature as a theorem about the Rindler wedge, not another copy of the algebra |

## How a row is read

The target is the encoded scalar, or the smallest settled identity that scalar actually states. The bridge framing (a duality, a consciousness claim, a dark sector) is left out unless the encoding is that claim. A proof of one part certifies that part. The coverage words are the design note's: `reduction`, `limit`, `derivation-step`, `property`, `cross-check`.

Difficulty relative to the cited library snapshot follows these bands.

| Band | Meaning |
|---|---|
| easy | Real algebra, a logarithm, or one elementary integral. The size of the Eddington balance |
| medium | A short argument in analysis or on finite matrices. The size of the Einstein trace or the MOND limits |
| hard | A classical derivation whose setup is not in Mathlib or Physlib. The size of a mode sum or a geodesic perturbation |
| research-level | A theory this checkout cannot import: no definitions to start from |

Every row has a negative control that fails on the true claim. A control that holds for every nearby formula is disclosed, the same way `η(R₀, R₀) = 1/2` was rejected as a FRET control.

Buckets:

| Bucket | Meaning |
|---|---|
| A | Derivable from the named library snapshot using a local lemma |
| B | Provable after a named library gap is filled |
| C | An owner or physics ruling has to fix the equation before a statement exists |
| D | The written claim is a conjecture, an empirical number, or an unsolved problem. A fragment may still be formalizable |

Four ids on this list are adjudicated not-a-bridge (`be-28`, `be-32`, `be-35`, `be-40`). Three are contested (`be-44`, `be-46`, `be-50`). A Lean lemma about the encoded scalar does not adjudicate membership. A property may occupy the one catalog `formalRef`. The covers word is `property`, and that reference does not light `formally-proved`. The rename review of bridges 22 and 31 does not change the formulas below.

**Λ, two symbols.** BE-20's `Λ` is the curvature-scale constant in `ρ = c² Λ / (8π G)`, the same symbol as Physlib's `Λ` in `FirstOrderFriedmann`: `(a'/a)² = (8πG/3)ρ − k c²/a² + Λ c²/3` (`Physlib.Cosmology.FLRW.Basic`). BE-19 and BE-54 put `Λ/3` in `H²`, and that symbol has dimension `[T⁻²]`. It equals Physlib's `Λ c²`. Using one letter for both is the negative control for BE-20 and BE-54.

## Library facts used below

Present and relevant:

- Real algebra, square roots, `Real.pi`, `Real.exp`, `Real.log`, filters and `Tendsto`. The proved catalog lemmas are this layer.
- `FirstOrderFriedmann` and `SecondOrderFriedmann`, and closed-form scale factors (de Sitter, dust, radiation, Milne). `Physlib.Cosmology.FLRW.Dynamics` is a TODO file: energy conditions and the singularity are not proved.
- The Standard Model Higgs potential `−μ²‖φ‖² + λ‖φ‖⁴`, smooth as a function. No Yukawa mass term and no trigonometric composite potential.
- QuantumInfo: von Neumann entropy `Sᵥₙ`, including `Sᵥₙ_eq_neg_trace_log`, matrix `log`, and a derivative of `Tr(Aˢ)` at `s = 1`. No modular-Hamiltonian first variation is named.
- Special relativity, Lorentz group, Dirac and Weyl spinors, tensor algebra. No Einstein equation, no geodesic, no black-hole thermodynamics.
- `PhyslibAlpha.Relativity.General.Schwarzschild.IncompressibleSphere` takes the interior and exterior metrics as given. Its header says the field equations are not verified. It has no perihelion advance.
- Canonical ensemble, including the two-state system used for BE-16. Boltzmann's constant. No Johnson–Nyquist parent beyond what PhysJS already proved, and no BCS gap equation.
- Electromagnetism through Maxwell, potentials, and point particles. No Casimir cavity and no Josephson junction.
- `Physlib.CondensedMatter.Topology.Basic` and several sibling files are module headers with no theorems. No Chern number and no Hall conductance.
- Units and dimensions. That layer is milestone 3's instrument, not a new one here.

Absent, and named again on the rows that need them: causal sets, Rindler wedges, WKB connection formulas, a Lane–Emden solver, a nuclear network, a holographic entropy theorem, a swampland statement.

## The forty

### BE-12 — thermal de Broglie wavelength

**Statement.** For `m > 0`, `k_B > 0`, `T > 0`, and `h = 2πℏ` with `ℏ ≠ 0`,

```
√(2π ℏ² / (m k_B T)) = h / √(2π m k_B T)
```

**Library.** Mathlib reals. Physlib's Planck constant is not required.

**Difficulty.** Easy. **Bucket A.**

**Negative control.** The dropped form with `ℏ` in the numerator and no `√(2π)`, the Wave Q encoding, is a different length. So is `ℏ / √(2 m k_B T)`.

**Left out.** Caldeira–Leggett dephasing, and the framing dependence on BE-11. The encoded scalar is the free-particle thermal wavelength.

### BE-14 — Ryu–Takayanagi prefactor

**Statement.** The encoded scalar is `S = k_B c³ A / (4 G ℏ)`, with `A` an input. With `ℓ_P² = ℏ G / c³` and `c ≠ 0`, `G ≠ 0`, `ℏ ≠ 0`,

```
k_B c³ A / (4 G ℏ) = k_B A / (4 ℓ_P²)
```

**Library.** Real algebra. No holographic entropy in Physlib.

**Difficulty.** Easy. **Bucket A.** The same lemma covers BE-43.

**Negative control.** `ℓ_P² = ℏ G / c²`, or the factor `2` in place of `4`.

**Left out.** The minimal-surface theorem, and the code-subspace map in `formula_latex`, which the module does not encode. Both are research-level and are not this statement.

### BE-15 — Model A coarsening exponent

**Statement.** For `Γ > 0`, `t > 0`, and `z > 0`, the scaling `L(t) = L₀ (t/t₀)^{1/z}` obeys `L(t)² / t = L₀² / t₀` if and only if `z = 2`. The `Γ` in `L² = Γ t` is the coarsening constant of dimension `[L²/T]`.

**Library.** Real powers, as in the Kibble–Zurek lemma.

**Difficulty.** Easy. **Bucket A.**

**Negative control.** Model B's `z = 3`, so `L³ ∝ t`, fails `L² = Γ t`.

**Left out.** The Model A Langevin equation. Functional integration over field space is still outside the encoding. Deriving `z = 2` from that PDE is a separate hard gap (a stochastic PDE), and it is not the encoded scalar. The Langevin kinetic coefficient is a different `Γ`.

### BE-17 — torsion–spin inversion

**Statement.** Let `κ = 8πG/c⁴ ≠ 0`. If every component satisfies `T^λ_{μν} = κ S^λ_{μν}`, the squared contractions obey `S·S = T·T / κ²`.

**Library.** Finite sums of reals. Physlib has no torsion. The Einstein–Cartan system is not required for this scalar.

**Difficulty.** Easy. **Bucket A.**

**Negative control.** `κ` in the numerator. That is the inversion run backwards.

**Left out.** The Einstein–Cartan field equation, and any Newtonian limit. `ACTIVE.md` already records that the repository has no derivation of that limit.

### BE-18 — dark-sector Yukawa product

**Statement.** There is no settled dark Lagrangian in the encoding. The AST is the product `m = g · v`.

**Library.** Physlib's Higgs potential is the Standard Model quartic. It has no dark gauge theory and no Yukawa term.

**Difficulty.** The product is empty as a theorem. **Bucket D.**

**Fragment.** The module notes' Standard Model bracket: with `v_dark = v_EW / √2` and `g = y`, `m = g v_dark` is `m = y v_EW / √2`. That rewriting is easy real algebra. **Negative control:** dropping `√2`, so `m = y v_EW`, which misses the notes' top-mass bracket. The fragment is a Standard Model convention. It is not a dark-matter gauge theory.

### BE-20 — vacuum density, Friedmann corollary

**Statement.** `PhysJS.Einstein.vacuum_density` already gives `ρ = c² Λ / (8π G)` for `κ = 8πG/c⁴` and `T_μν = −ρ c² g_μν`. The standalone addition is

```
(8π G / 3) ρ = Λ c² / 3
```

which is the cosmological term of `FirstOrderFriedmann` at the same `Λ`. A vacuum fluid of this density, added to `ρ` with the explicit `Λ` set to zero, reproduces that term.

**Library.** The nested lemma, plus `FirstOrderFriedmann`.

**Difficulty.** Easy. **Bucket A.** Do not reprove the density.

**Negative control.** The Einstein-static density `ρ = Λ c² / (4π G)`, which is Physlib's `einsteinStatic_density`, produces `(2/3) Λ c²`, twice the Friedmann term. Forgetting the `c²` between BE-20's `Λ` and the BE-19 symbol is the same failure.

**Left out.** A catalog `formalRef` on `be-20`. The design note keeps the density nested on `be-13`.

### BE-21 — KSS saturating value

**Statement.** The encoded equality is the saturating value

```
4π k_B (η/s) = ℏ
```

for `k_B ≠ 0`. The catalog formula is that equality.

**Library.** Real algebra.

**Difficulty.** Easy. **Bucket A.**

**Negative control.** `8π`, the Hawking factor already in `PhysJS.HawkingUnruh`, in place of `4π`.

**Left out.** The inequality `η/s ≥ ℏ/(4π k_B)`. The module states that inequality as a conjecture, saturated for an Einstein-gravity dual, and it is not the encoded scalar. Proving it is research-level, and it is false as a universal claim once higher-curvature terms are allowed. This row does not take that claim as the target.

### BE-22 — topological entanglement entropy, toric code

**Statement.** For four anyons of quantum dimension 1, the total quantum dimension is `D = √4 = 2` and the topological term in nats is `γ = ln 2`. The encoded decomposition is `S = α L − γ`, with the `O(L⁻¹)` term dropped.

**Library.** Real algebra and `Real.log`. No topological quantum field theory.

**Difficulty.** Easy. **Bucket A.**

**Negative control.** `γ = log₂ 2 = 1`, the bit convention. The module's evaluator takes `γ` in nats. Also `D = √2`, which is one anyon pair, not the toric code.

**Left out.** The Kitaev–Preskill theorem for a general anyon model, which is research-level, and the catalog's quantum-gravity identification of the boundary `R`, which is not in Kitaev–Preskill or Levin–Wen. The rename review does not change `γ = ln 2`.

### BE-23 — Planckian resistivity

**Statement.** The encoded formula is a one-parameter family

```
ρ(T) = ρ₀ + α_SYK (m* k_B T) / (n_e e² ℏ)
```

**Open question.** What, if anything, fixes `α_SYK`. Legros et al. 2019 report a coefficient of order 1 that depends on the material. Hartnoll 2015 reviews the phenomenology and does not derive a unique `α`. See the [source review](../research/Catalog-Judgments-Record.md#transport-and-scrambling) and the [material-specific comparison](../research/phase3-dataset-verification.md).

**Difficulty.** The family is not one equation. **Bucket C.**

**Fragment, after or beside the ruling.** At fixed `α_SYK`, `ρ(T) − ρ₀` is linear in `T`, and the Drude factor supplies the resistivity dimension (the Wave Q `m*` fix). **Negative control:** a `T²` Fermi-liquid term. The strange-metal/black-hole duality is not this fragment.

### BE-25 — integrated information

**Statement.** `Φ_max`, the minimum over partitions, is not encoded. The inner `ii` is a definition. The consciousness claim is not an equation of physics.

**Library.** No IIT in Physlib. QuantumInfo's mutual information is a different functional.

**Difficulty.** There is nothing to prove about consciousness. **Bucket D.**

**Fragment.** With the module's convention `0 · log 0 = 0`,

```
ii = p(s̃|s) log₂( p(s̃|s) / p(s̃) )
```

**Negative control.** The Kullback–Leibler reading the evaluator rejects, or dropping the zero convention so the expression is undefined at `p = 0`. The fragment is a definition in probability. It is not a bridge to consciousness.

### BE-26 — DNA mutation rate

**Statement.** `f(T, pH, EM)` is not a specified function. The entry's own issue is that a bare WKB rate with a proton, a `0.4 eV` barrier, and a `1 Å` width overshoots observed mutation rates by orders of magnitude, and `f` absorbs the difference. The mutation claim has no settled equation.

**Library.** No WKB and no molecular biology in Physlib.

**Difficulty.** **Bucket D.**

**Fragment.** For a constant barrier `V > E` the integral collapses:

```
∫_{x₁}^{x₂} √(2m(V−E)) dx = (x₂ − x₁) √(2m(V−E))
```

**Negative control.** A barrier below `E`, where the integrand is not real, or a linear ramp, which is not that product. A general WKB connection formula is a separate hard analysis gap. It is not a proof of a mutation rate.

### BE-27 — effective temperature

**Statement.** The encoded scalar is the rewriting

```
T_eff = T + Σ_active / k_B
```

and `T_eff = T` if and only if `Σ_active = 0`, for `k_B ≠ 0`.

**Library.** Real algebra.

**Difficulty.** Easy. **Bucket A.**

**Negative control.** The product `T · Σ_active / (k_B T)` with the `1` omitted. The dimensional audit already records that a monomial cannot match this sum.

**Left out.** The Cugliandolo–Kurchan frequency-dependent `T_eff(ω)`, which the reformulation replaced and which is not encoded.

### BE-28 — entropy-production sum

**Statement.** For a finite family,

```
σ = Σ_i J_i X_i
```

and if every product is `≥ 0` then `σ ≥ 0`.

**Library.** Finite sums.

**Difficulty.** Easy. **Bucket A.** This is a property of a definition. Membership records the id as not-a-bridge. The equality is the module's definiendum of `σ`.

**Negative control.** One flipped sign: the sum of the flipped family is not `σ`, and non-negativity fails.

**Left out.** The variational maximum-entropy-production principle, which the module's warning says is not what is encoded.

### BE-30 — first variation of entanglement entropy

**Statement.** For a smooth curve of full-rank density matrices on a finite index set with `Tr ρ(t) = 1`,

```
d/dt S(ρ(t)) = − Tr( ρ̇(t) log ρ(t) )
```

At first order, `δS = δ⟨K⟩` with modular Hamiltonian `K = −log ρ`. The encoded FLM line is this identity, with the holographic reading left out.

**Library.** QuantumInfo gives `Sᵥₙ`, matrix `log`, and the scalar derivative of `Tr(Aˢ)` at `s = 1`. The state-variation lemma is not named. It is ordinary matrix analysis from those ingredients.

**Difficulty.** Medium. **Bucket A.**

**Negative control.** A finite difference `S(ρ') − S(ρ)` equals `⟨K⟩_{ρ'} − ⟨K⟩_ρ` only to first order. A state a finite distance away fails the equality.

**Left out.** The holographic first law that identifies `K` with an area variation. That identification is research-level.

### BE-31 — Benincasa–Dowker coefficients

**Statement.** The encoded scalar, for `d = 4`, is

```
R_est(p) = (8/√6) ℓ_P⁻² [1 − N₀ + 9 N₁ − 16 N₂ + 8 N₃]
```

[Benincasa and Dowker (2010)](https://arxiv.org/abs/1001.2725), equations (2), (3) and (12),
give the layer operator and the proposed continuum mean □φ − Rφ/2. With Nᵢ counting
layer i+1 and discreteness scale ℓ = ℓ_P, evaluate B on the constant −2. Using −1
would instead target R/2. A local estimator on one sprinkling is not an exact
continuum curvature measurement.

**Library.** No causal set, no Lorentzian sprinkling, no interval-abundance expansion.

**Difficulty.** Research-level. **Bucket B.** The gap is that continuum-limit expansion.

**Negative control.** The `d = 3` coefficient set, or a flipped sign on `N₁`.

**Fragment that does not fill the gap.** The linear form vanishes at `(N₀,N₁,N₂,N₃) = (−1,0,0,0)`, and `(4/√6)² = 8/3`. That arithmetic is easy and does not justify the coefficients. The rename review does not change them.

### BE-32 — one-element Born overlap

**Statement.** For one group element, with real and imaginary parts `c` and `s`,

```
|⟨ψ_A|U(g)|ψ_B⟩|² = c² + s²
```

and the module rejects `c² + s² > 1`.

**Library.** Real algebra. The group integral is not encoded.

**Difficulty.** Easy. **Bucket A.** Membership records the id as not-a-bridge.

**Negative control.** `c² − s²`.

**Left out.** The Giacomini–Castro-Ruiz–Brukner transformation, and the Haar integral over a non-compact group.

### BE-33 — finite-temperature exponent at a quantum critical point

**Statement.** For `z > 0`, `T > 0`, `T₀ > 0`,

```
ξ(T) = ξ₀ (T/T₀)^{−1/z}
```

At `z = 1`, `ξ T = ξ₀ T₀`.

**Library.** `Real.rpow`, the same bookkeeping as Kibble–Zurek.

**Difficulty.** Easy. **Bucket A.**

**Negative control.** The retired exponent `−ν/z`. The module's old pin `−0.71` fails `−1/z` at `z = 1`.

**Left out.** Hertz–Millis theory, and the universality-class label. The entry already flags that "3D Heisenberg" is the wrong name for itinerant Hertz–Millis. The exponent identity does not choose a class.

### BE-35 — crossing residual of one block

**Statement.** For a real function `g`,

```
g(u,v) − g(v,u) = −( g(v,u) − g(u,v) )
```

and the residual is `0` for every `g` when `u = v`.

**Library.** Real algebra.

**Difficulty.** Easy. **Bucket A.** Membership records the id as not-a-bridge. The diagonal point `u = v = 1/4` vanishes for every `g`, so it is not a control, just as `η(R₀, R₀) = 1/2` was not a FRET control.

**Negative control.** The claim that the residual vanishes at `u = 1/2`, `v = 1/4` for a block that is not symmetric.

**Left out.** The infinite sum over `(Δ, ℓ)`, positivity, and unitarity. That programme is research-level and is not the encoded residual.

### BE-36 — GW170817 speed bound

**Statement.** `|c_GW − c| / c ≤ 10^{−15}` is a measured number. The design note already excludes it from milestone 2b. The TeVeS action is the framing, and the encoded scalar is the ratio.

**Library.** Nothing to derive a measured bound from.

**Difficulty.** **Bucket D.**

**Fragment.** The signed ratio `(c_GW − c)/c` is dimensionless. **Negative control:** treating the catalog's symmetric absolute value as the published one-sided bound. The confrontation already separates those two. A Lean proof that the number is `10^{−15}` would be an assertion of the measurement.

### BE-37 — Shapiro delay as an elementary integral

**Statement.** For `0 < R_near < R_far` and `c ≠ 0`,

```
∫_{R_near}^{R_far} (2 G M / c³) (dr / r) = (2 G M / c³) ln(R_far / R_near)
```

That integral is the encoded formula.

**Library.** Mathlib's integral of `1/x`. No Schwarzschild geodesic.

**Difficulty.** Easy. **Bucket A.**

**Negative control.** The factor `1` in place of `2`, the same half that BE-51 uses `γ = 0` to catch, or `log₁₀`.

**Left out.** The impact-parameter Shapiro formula `(1+γ)(2GM/c³) ln(4 r_e r_r / b²)`, and the Cassini measurement. The module's logarithm of a radius ratio is the whole statement.

### BE-39 — schematic asymptotic-safety polynomials

**Statement.** The displayed `β_g` and `β_λ` have coefficients `A, B, C, D, E, F` that the entry itself calls scheme-dependent and truncation-dependent.

**Open question.** Which truncation (Einstein–Hilbert, `f(R)`, or another) is the claim, and therefore which numbers those coefficients are.

**Difficulty.** There is no unique polynomial. **Bucket C.**

**Fragment, for any coefficients.** `β_g(0,0) = β_λ(0,0) = 0`, the linearization is `β_g ≈ 2g` and `β_λ ≈ −2λ`, and a non-zero constant term fails the Gaussian point. **Negative control:** `β_λ = +2λ`. Existence of a non-Gaussian ultraviolet fixed point stays out of the fragment. It is an open research claim even after a truncation is chosen.

### BE-40 — composite-Higgs potential, scale freedom

**Statement.** With `θ = h/f` and `f ≠ 0`,

```
V(h)/f⁴ = −α sin²θ + β [sin⁴θ − sin²θ cos²θ]
```

depends on `h` only through `θ`. Both terms carry `f⁴`.

**Library.** Real trigonometric identities. Physlib's Higgs potential is the Standard Model quartic, not this function.

**Difficulty.** Easy. **Bucket A.** Membership records the id as not-a-bridge.

**Negative control.** The pre-correction first term `−α f² sin²(h/f)`. Then `V/f⁴` depends on `f`, which is the dimensional inhomogeneity the entry records as corrected.

**Left out.** SILH matching onto a confining theory.

### BE-41 — swampland distance conjecture

**Statement.** `m(φ) = m₀ exp(−α |φ−φ₀| / M_P)` is a conjecture about string effective field theories. The entry says it is not confirmed.

**Library.** `Physlib.StringTheory.Basic` does not contain this conjecture. Mathlib has the exponential.

**Difficulty.** **Bucket D.**

**Fragment.** For `α > 0` and `M_P ≠ 0`, `m(φ₀) = m₀` and `m` decreases as `|φ−φ₀|` grows. **Negative control:** a power-law tower `m ∝ |φ|^{-α}`. The fragment is calculus. It is not the conjecture.

### BE-43 — wormhole area and the Planck area

**Statement.** The AST encodes the equality `S = k_B A_wormhole / (4 ℓ_P²)`, despite the `∼` in `formula_latex`. Under `ℓ_P² = ℏ G / c³` this equals BE-14's SI form on the same area.

**Library.** The same real algebra as BE-14.

**Difficulty.** Easy. **Bucket A.** One lemma with BE-14. A second write-up would be a copy.

**Negative control.** The same wrong Planck area as BE-14.

**Left out.** ER=EPR, the claim that entanglement is a wormhole. That equivalence is a conjecture. The area-law dictionary does not prove it.

### BE-44 — soft hair

**Statement.** `formula_latex` is a BMS charge integral whose vector `Y^z` the entry says is ambiguous: a supertranslation scalar, or a superrotation vector. The AST encodes a different object, `Q² = ∫ (∂_u C)² du`, an `L²` norm of the news.

**Open question.** Which charge is meant, and whether the encoded square is that charge. The adjudication note leaves the id contested for this reason.

**Difficulty.** There is no single integrand. **Bucket C.**

**Fragment.** For a real function `n`, `∫ n(u)² du ≥ 0` on an interval where the integral exists. **Negative control:** the integral of `n` rather than `n²`, which can be negative. The fragment does not mention `Y^z` and does not prove a BMS algebra. That algebra, once the ruling picks a charge, is still a hard gap: null infinity and the news tensor are not in Physlib.

### BE-45 — trans-Planckian censorship, extra term

**Statement.** The canonical conjecture is `N_e < ln(M_P / H_inf)`. The catalog adds `−γ log(r/0.01)`. The entry says that term has no published derivation and that the logarithm's base is unspecified.

**Open question.** Whether the extra term is part of the claim, and in which base. Until that is fixed, the displayed formula is not one inequality.

**Difficulty.** **Bucket C.**

**After a ruling that drops the extra term.** The remainder is still the Bedroya–Vafa conjecture, which would then be bucket D. A logarithm of a mass-to-Hubble ratio is dimensional bookkeeping, not a proof of censorship. **Negative control for the canonical shape:** `N_e < M_P/H_inf` with the logarithm omitted.

### BE-46 — multiverse measure

**Statement.** `P[O] = ∫ dμ[g,φ] W[g,φ] δ(O − O[g,φ])` names the measure `W` that the entry says is the unsolved problem. The AST encodes one proposal, `P(Λ) = A exp(−α/Λ)`, and the module says other measures give other shapes. The id is contested.

**Library.** No measure on a space of geometries.

**Difficulty.** **Bucket D.**

**Fragment.** For `α > 0`, `exp(−α/Λ) → 0` as `Λ → 0⁺`, and `exp(−α/Λ) → 1` as `Λ → ∞`. **Negative control:** `exp(−α Λ)`, which tends to `1` as `Λ → 0⁺`. The fragment distinguishes a shape. It does not choose `W`.

### BE-47 — BBN with a dark sink

**Statement.** The two-body piece `dY/dt + 3 H Y = ⟨σv⟩_SM n_p n_n` is the Kolb–Turner continuity equation. The dark sink `−⟨σv⟩_dark n_χ² ε_transfer` is the extension the entry calls unverified.

**Open question.** Whether `ε_transfer` is a derived coupling or a free parameter, and what its value is.

**Difficulty.** **Bucket C.**

**Fragment.** Deleting the dark term recovers a two-body source plus the dilution `3 H Y`. The coefficient `3` is the settled continuity factor. **Negative control:** a dilution `2 H Y`. Turning that continuity equation into a theorem still wants a reaction network and a Hubble rate; Physlib has Friedmann solutions and no nuclear rates. That gap stays even after the ruling, and it is not this row's blocker.

### BE-48 — GRW rate

**Statement.** `λ_GRW(m) = λ₀ m / m₀` with `λ₀ ≈ 10^{−16} s^{−1}` and `m₀` a nucleon mass. The number `λ₀` is a parameter of the model. CSL uses a different rate. The entry records both.

**Library.** No collapse model.

**Difficulty.** **Bucket D.**

**Fragment.** The linear amplification `λ(m)/λ(m₀) = m/m₀` for `m₀ ≠ 0`. **Negative control:** the CSL form the module names, `γ D₀ n_out`, which is not proportional to mass through `m/m₀` alone. The fragment is the model's definition. It does not derive `10^{−16} s^{−1}`.

### BE-49 — quantum Darwinism decay

**Statement.** `I(S:F_k) = I(S:E) − O(k^{−α})` with a free exponent. The entry says this algebraic form is not derived from Zurek's formalism.

**Library.** QuantumInfo has quantum mutual information. It does not have this decay.

**Difficulty.** **Bucket D.**

**Fragment.** If the deficit is `C k^{−β}` with `β > 0` and `k → ∞`, then `I(S:F_k) → I(S:E)`. **Negative control:** a constant deficit, which does not tend to the plateau. The fragment is a limit. It is not a derivation of the exponent.

### BE-50 — time-symmetric residual

**Statement.** When `A_ret + A_adv ≠ 0`,

```
(A_ret − A_adv) / (A_ret + A_adv) = 0  ↔  A_ret = A_adv
```

and the encoded field is the half-sum. The id is contested. The lemma does not decide the contest.

**Library.** Real algebra. Physlib has retarded potentials in the electromagnetic kinematics and no absorber theory.

**Difficulty.** Easy. **Bucket A.**

**Negative control.** The fully retarded field, `A_adv = 0` with `A_ret ≠ 0`, gives residual `1`, not `0`.

**Left out.** The absorber boundary condition as a theory of radiation reaction. That argument is not the encoded residual.

### BE-52 — perihelion advance

**Statement.** From the orbit equation

```
d²u/dφ² + u = G M / h² + 3 G M u² / c²
```

with `u = 1/r` and `0 < e < 1`, the leading weak-field advance per radial period above the Newtonian `2π` is

```
Δφ = 6π G M / (a (1−e²) c²)
```

**Library.** Physlib has no geodesic and no Binet equation. The Schwarzschild alpha file does not verify the field equations and does not compute a precession. Mathlib can integrate the perturbed oscillator once the orbit equation is a premise; it does not supply that equation.

**Difficulty.** Hard. **Bucket B.** The gap is the Schwarzschild orbit equation.

**Negative control.** The Newtonian orbit, with the `3 G M u²/c²` term removed, gives advance `0`. The closed ellipse spans `2π` per radial cycle. Replacing `6π` by `2π` in the advance would give one third of the leading relativistic effect.

**Left out.** The conversion from radians per orbit to arcseconds per century. That conversion is easy and is not the physics. The full numerical geodesic is a different instrument.

### BE-54 — positive-tension Randall–Sundrum correction

**Statement.** `PhysJS.QuantumBounce.dictionary` is the catalog `formalRef` on `be-19`. It already proves the `σ → ∞` limit and the unphysical match at `σ = −ρ_c/2`. BE-54 does not get a second key for that cross-check. The standalone addition, for `σ > 0` and `ρ > 0`, is

```
H²_RS − H²_FRW = (8π G / 3) ρ² / (2σ) > 0
```

with `H²_FRW = (8πG/3)ρ + Λ/3` in the module's `[T⁻²]` convention. Separately, that `H²_FRW` matches `FirstOrderFriedmann` at `k = 0` when the module's `Λ` equals Physlib's `Λ c²`.

**Library.** The existing cross-check, plus `FirstOrderFriedmann`.

**Difficulty.** Easy. **Bucket A.** Do not reprove the limit.

**Negative control.** The factor `1 + ρ/σ`, missing the `2`. And calling `σ < 0` a physical brane, which the existing covers line already refuses. A third control is identifying the module's `Λ` with Physlib's `Λ` and dropping `c²`.

**Left out.** A derivation of the brane Friedmann equation from the five-dimensional Einstein equation. The polynomial is the statement.

### BE-55 — integer Hall reciprocal

**Statement.** For `C ∈ ℤ`, `C ≠ 0`, and `e ≠ 0`,

```
σ_xy = C e² / h,    R_H = h / (C e²),    σ_xy R_H = 1
```

and `R_K = h/e²`, so `R_H = R_K / C`.

**Library.** Real algebra. `Physlib.CondensedMatter.Topology` has no theorems.

**Difficulty.** Easy. **Bucket A.**

**Negative control.** `C` replaced by `C+1`, or `e` in place of `e²`.

**Left out.** TKNN: the Chern number of a Bloch bundle equals this `C`. That theorem is research-level. The post-2019 exactness of `R_K` in SI is a metrological convention, not this lemma.

### BE-56 — Casimir pressure

**Statement.** The ideal zero-temperature pressure between perfect conductors is

```
F/A = −π² ℏ c / (240 d⁴)
```

for `d > 0`. The coefficient is the content.

**Library.** Mathlib's Riemann zeta function at negative integers, via Bernoulli numbers, is the special-function ingredient. This triage has not pinned the lemma name. Physlib's electrodynamics has no cavity mode sum. The elementary step that does not need the sum: if the energy per unit area is `E/A = −π² ℏ c / (720 d³)`, then `−∂(E/A)/∂d = −π² ℏ c / (240 d⁴)`, because `720/3 = 240`.

**Difficulty.** Hard. **Bucket B.** The gap is the regularized electromagnetic mode sum. The derivative step is easy once that energy is a premise, and it is not the gap.

**Negative control.** `360` in the denominator, one polarization instead of two, or `720` left in the pressure.

**Left out.** Finite conductivity, roughness, temperature, and the sphere-plate geometry the confrontation uses. The ideal formula is the statement.

### BE-57 — Unruh temperature from the wedge

**Statement.** A uniformly accelerated observer has

```
T = ℏ a / (2π c k_B)
```

because the Minkowski vacuum is a KMS state on the Rindler wedge at that temperature.

**Library.** The algebra of `T_U`, and its match to Hawking temperature at `a = c⁴/(4 G M)`, are `PhysJS.HawkingUnruh.dictionary`, the catalog `formalRef` on `be-42`. BE-57 does not get a second key for that cross-check. Physlib has Lorentz boosts and no Rindler wedge, no modular Hamiltonian of the wedge, and no Bisognano–Wichmann theorem.

**Difficulty.** Research-level. **Bucket B.** The gap is that wedge theorem. A standalone proof that only repeats `T_U`'s definition adds nothing.

**Negative control.** `4π` in the denominator, which is Hawking's factor and is already the cross-check's failure mode at `c⁴/(2 G M)`, or `a` replaced by coordinate acceleration.

**Left out.** A laboratory detection. The catalog defers the confrontation because the scale is far below what has been measured.

### BE-59 — Josephson frequency

**Statement.** For the pair charge `2e`,

```
f = (2e / h) V,    K_J = 2e / h,    f = K_J V
```

**Library.** Real algebra. No junction in Physlib.

**Difficulty.** Easy. **Bucket A.**

**Negative control.** `e` in place of `2e`, a single electron rather than a Cooper pair.

**Left out.** The tunneling Hamiltonian. The factor `2` is a premise, the pair charge, the same way the Eddington proof takes the two forces as premises.

### BE-60 — Laughlin fraction

**Statement.** For `ν = 1/3`,

```
R_xy = 3 h / e² = 3 R_K
```

and `σ_xy = ν e² / h`. At `ν = 1` the formula is BE-55.

**Library.** The same algebra as BE-55.

**Difficulty.** Easy. **Bucket A.** It should follow the BE-55 lemma, not duplicate it.

**Negative control.** `R_xy = R_K / 3`, the fraction inverted.

**Left out.** The Laughlin wavefunction and the anyon charge `e/3`. Those are research-level. The fraction arithmetic is the statement.

### BE-62 — BCS weak-coupling ratio

**Statement.** In the weak-coupling limit of the BCS gap equation,

```
2 Δ(0) / (k_B T_c) = 2π e^{−γ}
```

where `γ` is the Euler–Mascheroni constant. The module's `≈ 3.528` is a rounding of that exact value (`2π e^{−γ} ≈ 3.52775`).

**Library.** Mathlib has `Real.exp`, `Real.pi`, and the Euler–Mascheroni constant. Neither Mathlib nor Physlib has the BCS gap equation or the integral that produces `e^{−γ}` from it.

**Difficulty.** Hard. **Bucket B.** The gap is that integral. Defining the constant as `2π e^{−γ}` and simplifying it is the module's definition, not a derivation.

**Negative control.** `e^{γ}` in the numerator, or the round value `4`, which sits in the strong-coupling range the confrontation already separates from `3.528`.

**Left out.** Strong-coupling materials. The entry's own caveat is that measured ratios run from a little below `3.5` to about `5`.

### BE-63 — Chandrasekhar prefactor

**Statement.** Keep `ω₃⁰` symbolic. It is defined as `−ξ² θ'` at the first zero of the `n = 3` Lane–Emden function, and the decimal `2.01824` is not part of the theorem. From

```
n = ρ / (μ_e m_u)
p_F = ℏ (3 π² n)^{1/3}
P = (1/4) n p_F c
M = 4π (K / (π G))^{3/2} ω₃⁰
```

with `P = K_ρ ρ^{4/3}` and `K_ρ = K_n / (μ_e m_u)^{4/3}`, `K_n = (ℏ c / 4) (3 π²)^{1/3}`, conclude

```
M = (ω₃⁰ √(3π) / 2) (ℏ c / G)^{3/2} (μ_e m_u)^{−2}
```

The `ρ_c` in the Lane–Emden scale cancels for `n = 3`. The chain was checked by setting `ℏ = c = G = μ_e m_u = 1`: both routes give the same `K`.

**Library.** Real algebra and roots, the same band as the Jeans mass. No Lane–Emden solver, and none is required while `ω₃⁰` stays a parameter.

**Difficulty.** Medium. **Bucket A.**

**Negative control.** `√π / 2` in place of `√(3π) / 2`, or dropping `ω₃⁰`.

**Left out.** The numerical value of `ω₃⁰`, and stellar rotation or magnetic support. The confrontation's super-Chandrasekhar caveat stays outside the lemma.

## Bucket A, easiest first

The first rows are the ones whose negative control is a wrong prefactor. The later rows are real, and several of them are close to a definition; a covers line has to say so, or the lemma only shows that a matcher accepts the formula.

1. **BE-12.** The two writings of the thermal wavelength. The historical missing `√(2π)` fails.
2. **BE-59.** `f = 2eV/h`. The single-electron factor fails.
3. **BE-55.** `σ_xy R_H = 1`. A shifted plateau index fails.
4. **BE-60.** `ν = 1/3` gives `3 R_K`. Do this after BE-55.
5. **BE-21.** The saturating `4π`. The Hawking `8π` fails.
6. **BE-14.** The SI form and the Planck-area form. One lemma.
7. **BE-43.** The same lemma, on a wormhole area. Not a second project.
8. **BE-37.** The integral of `1/r`.
9. **BE-54.** The positive-tension factor `1/2`. The limit is already proved.
10. **BE-17.** The torsion inversion.
11. **BE-27.** The sum `T + Σ/k_B`.
12. **BE-22.** `γ = ln 2` for the toric code.
13. **BE-20.** The Friedmann corollary only. The density is already proved.
14. **BE-15.** `z = 2` against `z = 3`.
15. **BE-33.** `−1/z` against the retired `−ν/z`.
16. **BE-50.** The residual. A pure retarded field fails.
17. **BE-32.** `c² + s²`.
18. **BE-28.** The finite sum. Say in the covers line that this is the definition of `σ`.
19. **BE-40.** `V/f⁴` depends only on `h/f`.
20. **BE-35.** Antisymmetry off the diagonal. The point `u = v` is not a control.
21. **BE-63.** The polytropic prefactor, `ω₃⁰` symbolic. Medium.
22. **BE-30.** The first variation of `Sᵥₙ`. Medium.

## Where this sits relative to milestone 3

Milestone 3 stays the Buckingham monomials: an exponent tuple in `ℚ`, form rather than prefactor, a decoy row as the negative control, keyed by the existing `be-` or `CE-` id under the catalog design note. This triage adds no row to that milestone, does not change its covers line, and does not reorder it.

The bucket-A statements are the same kind of work as milestone 2b: a reduction, a limit, or a derivation-step on an encoded scalar. They can be taken up after the landed 2b rows, beside milestone 3, without becoming part of it. A dimensional-only fragment of a C or D row is the kind of statement milestone 3 already owns for the catalog. It is not given a second plan here.

Ranks 3 and 4 of the atlas table are a different list. This note does not insert catalog rows into that list.

## Summary

| Id | Bucket | Difficulty | Target |
|---|---|---|---|
| BE-12 | A | easy | the two writings of `λ_T` |
| BE-14 | A | easy | SI form equals `k_B A/(4 ℓ_P²)` |
| BE-15 | A | easy | `z = 2` iff `L² ∝ t` |
| BE-17 | A | easy | `S·S = T·T / κ²` |
| BE-18 | D | — | no dark Lagrangian; SM `√2` bracket only |
| BE-20 | A | easy | Friedmann corollary; density already proved |
| BE-21 | A | easy | saturating value `4π`; the inequality stays out |
| BE-22 | A | easy | toric-code `γ = ln 2` |
| BE-23 | C | — | `α_SYK` unfixed (Legros, Hartnoll) |
| BE-25 | D | — | `ii` is a definition; `Φ_max` is not encoded |
| BE-26 | D | — | `f` unspecified; constant-barrier integral only |
| BE-27 | A | easy | `T_eff = T + Σ/k_B` |
| BE-28 | A | easy | finite sum; the definition of `σ` |
| BE-30 | A | medium | `dS/dt = −Tr(ρ̇ log ρ)` |
| BE-31 | B | research-level | BD coefficients; gap is the sprinkling expansion |
| BE-32 | A | easy | `c² + s²` |
| BE-33 | A | easy | exponent `−1/z` |
| BE-35 | A | easy | antisymmetry; `u = v` is not a control |
| BE-36 | D | — | measured `10^{−15}`; excluded from milestone 2b |
| BE-37 | A | easy | `∫ dr/r = ln` |
| BE-39 | C | — | coefficients `A`–`F` are scheme-dependent |
| BE-40 | A | easy | `V/f⁴` depends only on `h/f` |
| BE-41 | D | — | distance conjecture; exponential shape only |
| BE-43 | A | easy | same Planck-area lemma as BE-14 |
| BE-44 | C | — | `Y^z` ambiguous; encoded object is an `L²` norm |
| BE-45 | C | — | extra `γ` term and log base; remainder would be a conjecture |
| BE-46 | D | — | `W` is the unsolved measure; one exponential shape only |
| BE-47 | C | — | `ε_transfer` unverified |
| BE-48 | D | — | `λ₀` is a parameter; linear amplification only |
| BE-49 | D | — | free exponent; the limit of a power only |
| BE-50 | A | easy | residual zero iff `A_ret = A_adv` |
| BE-52 | B | hard | `6π` from the orbit equation; gap is that equation |
| BE-54 | A | easy | positive-tension factor `1/2`; limit already proved |
| BE-55 | A | easy | `σ_xy R_H = 1` |
| BE-56 | B | hard | Casimir `240`; gap is the mode sum |
| BE-57 | B | research-level | Rindler KMS temperature; algebra already proved |
| BE-59 | A | easy | `f = 2eV/h` |
| BE-60 | A | easy | `ν = 1/3` gives `3 R_K` |
| BE-62 | B | hard | `2π e^{−γ}`; gap is the gap-equation integral |
| BE-63 | A | medium | polytropic prefactor; `ω₃⁰` stays symbolic |

Use the rows above as a feasibility assessment for the cited sources. For a coverage report, read the manifest through `upt atlas --verification --json`. Bucket membership gives neither a proof nor a physical validation.
