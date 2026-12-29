# Searching formal libraries for atlas bridge statements

The 2026-09-24 search compared 20 textbook relations with the libraries and revisions in §3.
It asked whether an existing theorem justified the **transformation** recorded by a bridge.
One pendulum theorem qualified. The fixed-time central limit theorem and the converse of the
wave-equation claim gave partial matches. The search found no other qualifying statements.

This is a result about the search sample. For proofs written for the atlas itself, consult the
[Lean sources](../../lean/), [declaration manifest](../../formal/lean/manifest.json) and
[review procedure](../../WORKFLOWS.md#checking-the-verification-pilot).
The catalog also contains original proposals. The absence of a formal counterpart neither
validates nor refutes a proposal.

## 1. The reviewed pendulum reference

| Field | Value |
|---|---|
| Bridge | `ab-pendulum-linear` (approximation, pendulum → spring), `src/atlas/oscillators/bridges-limits.ts` |
| `system` | `lean4-physlib` |
| `statement` | `ClassicalMechanics.SimplePendulum.linearizedEquationOfMotion_iff`, with `toHarmonicOscillator_ω` (ω = √(g/ℓ)) |
| `version` | `physlib@5ad56e24de155462acd8478458292347393d5908 lean4:v4.34.0` |
| `axioms` | `propext`, `Classical.choice`, `Quot.sound`, measured with `#print axioms` on a local build. A `sorry` control printed `sorryAx` |
| `fidelity` | `sanity-lemmas` |

**The fidelity method.** `tests/atlas/formal-sanity.test.ts` instantiates each quoted
Lean statement on a known pendulum (m = 0.3 kg, g = 9.81 m/s², ℓ = 1.2 m). It checks that the
record asserts the same thing there: mass mℓ², spring constant mgℓ, so ω0² = g/ℓ.

**The reference certifies the TRANSFORMATION, not `bound.delta`.** Physlib's period results concern
`periodFormula`, and the inspected Physlib revision did not tie `periodFormula` to the motion. The gate
`bun run atlas:formal-gate` re-measures the axioms (`tools/formalref-axiom-gate/`,
`formal/physlib/`).

## 2. How to interpret a formal reference

The library supplies a statement and its proof. A reviewer still has to compare its hypotheses,
conclusion and scope to the physical claim. For instance, a bound on a dispersion relation and
a proof that a plane wave solves a PDE answer separate questions. A review should identify
which of those steps is being certified. See the [design rationale](../design/roadmap-lean-proven-bridges.md).

The source for the search question is the owner decision of 2026-09-24
([Amendment 10](atlas-benchmark-preregistration.md)). It deferred the five-reference criterion.
The [original report and corrections](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/5948bc282eccc357a2576f8b346c8a3f997cd9b4/docs/research/phase-4-formalref-scoping.md)
preserve the decision verbatim, the secondhand 2026-09-22 relay, the 2026-09-24 repository
inspection and the 2026-09-30 correction to the PhysJS assumptions. The search results
depend on library revisions, independent of where subsequent proofs are maintained.

## 3. Per-bridge search

### Sources and method

| Library | Version | Method |
|---|---|---|
| Physlib (formerly PhysLean) | `5ad56e24` (S4.6, the pin) | The S4.6 search: full tree, every candidate file read, axioms measured (`Atlas-Phase-4-Design.md`, S4.6) |
| Physlib | HEAD `1c81053a` (2026-09-24 17:36 UTC) | Tree diff against `5ad56e24`: four new `.lean` files (`OfGaussianInt`, `DensityUncertainty`, `MomentMap`, `MomentMapCohomology`), none relevant. The candidate files were read again at HEAD |
| Mathlib | master `bd6c1abe` (2026-09-24 16:12 UTC) | Full tree (9,149 `.lean` files) searched by topic. Mathlib's own theorem indexes read: `docs/undergrad.yaml`, `docs/100.yaml`, `docs/1000.yaml`. GitHub code search by identifier |
| Mathlib | `5ed29652` (2026-09-15) | The revision that Physlib pins at both `5ad56e24` and `1c81053a`. Checked for the one Mathlib counterpart |
| Other systems | — | Coq/Rocq (Coquelicot), Isabelle AFP, HOL Light, HOL4, Mizar, Metamath, ACL2, PVS, and the literature. Searched by a read-only subagent (§3.3) |

**An instrument defect, found by a positive control.** GitHub code search with a QUOTED phrase
returned nothing for `"wave equation"` in Physlib, but Physlib has `WaveEquation/Basic.lean`.
Identifier searches (`WaveEquation`, `planeWave_waveEquation`, `IsPreBrownianReal`) found their
files. So this report uses only identifier searches, and it discards every empty result from a
quoted phrase.

**Mathlib's own index confirms the PDE gap.** `docs/undergrad.yaml` at `bd6c1abe` lists
"solving the Laplace equations", "heat equations" and "wave equations" with an empty declaration,
which means not formalized. `docs/1000.yaml` lists Donsker's theorem with no declaration.

### 3.1 The table

"None" means the search found no matching statement at the versions above. The Other column comes
from §3.3.

| Bridge | Claim | Physlib | Mathlib | Other | Result |
|---|---|---|---|---|---|
| `ab-spring-lc` | spring ≡ LC by rescaling, ω² dictionary | `HarmonicOscillator` exists (m, k, ω = √(k/m), `EquationOfMotion`). No LC circuit | No circuit. ODE infrastructure only (`Analysis/ODE`) | none | none |
| `ab-damped-rlc` | damped spring ≡ RLC when ζ matches | `DampedHarmonicOscillator` (damping classes, `qualityFactor`, `relaxationTime`). No RLC | none | Related only: damped-oscillator flows in Isabelle AFP `Matrices_for_ODEs`, and HOL4 second-order ODE work applied to a circuit. No mechanical ↔ electrical equivalence (agent) | none |
| `ab-pendulum-linear` | sin θ → θ, ω0² = g/ℓ | `linearizedEquationOfMotion_iff` | — | — | **recorded (§1)** |
| `ab-damped-massless` | m → 0, overdamped | No m → 0 limit. `toUndamped_equationOfMotion` is the γ = 0 case, the opposite regime | none | none | none |
| `ab-chain-wave` | mass–spring chain → 1D wave, c² = κa²/m | `TightBindingChain` is quantum. `CoupledSpringPotential` (PhyslibAlpha) has potential lemmas and no continuum limit. `Vibrations/LinearTriatomic.lean` is a stub with one TODO | none | Related only: Boldo et al. (Coq) prove the convergence of a finite-difference scheme for the wave equation. A numerical grid is not a physical lattice (agent) | none |
| `ab-walk-diffusion` | random walk → Fick, D = Δx²/(2Δt) | none | `ProbabilityTheory.tendstoInDistribution_inv_sqrt_mul_sum_sub` (the CLT) covers the fixed-time Gaussian marginal only. Donsker not formalized | Isabelle HOL-Probability `central_limit_theorem` and HOL Light `INTEGRABLE_CLT`: the same fixed-time class as Mathlib (both read) | **partial (§4.2)** |
| `ab-heat-diffusion` | heat ≡ Fick, κ/(ρc_p) ↦ D | none | "heat equations" not formalized | HOL Light (Deniz and Rashid) defines `heat_equation` and proves a series solution. No statement relates it to diffusion (read) | none |
| `ab-schrodinger-diffusion` | t = −iτ, D = ħ/(2m) | `QuantumMechanics/FreeParticle/Basic` has three mass lemmas. No time-dependent free Schrödinger equation. The `Wick*` files are Wick's theorem, not Wick rotation | none | none | none |
| `ab-langevin-diffusion` | ⟨x²⟩ → 2Dt, D = k_BT/γ | none | `BrownianMotion/Basic` defines pre-Brownian motion. No SDE and no Ornstein–Uhlenbeck (identifier searches empty) | none | none |
| `ab-stokes-einstein` | D = k_BT/(6πηa) | `NavierStokes.lean` proves conservative ↔ convective only. No drag on a sphere, no Einstein relation | none | none | none |
| `ab-telegraph-diffusion` | drop τu_tt, ε = τDq² | none | none | HOL Light `telegrapher_eq.ml` defines the telegrapher's equations. No τ → 0 theorem (definitions read) | none |
| `ab-telegraph-wave` | drop u_t, c² = D/τ | none | none | Related only: a lossless case (R = G = 0) in the Deniz 2024 thesis. It is not the drop-u_t reduction (agent) | none |
| `ab-heat-laplace` | steady state: T linear | none | "Laplace equations" and "heat equations" not formalized. Ingredient only: `is_const_of_deriv_eq_zero` (`Analysis/Calculus/MeanValue.lean:751`) | HOL Light `heat_conduction.ml` has no steady-state or Laplace statement (read) | none |
| `ab-string-wave` | small slopes, c² = F/μ | No string module | none | none | none |
| `ab-wave-dalembert` | every C² solution is F(x − ct) + G(x + ct) | `planeWave_waveEquation` proves the CONVERSE: plane waves solve the wave equation | "wave equations" not formalized | Coq/Coquelicot `examples/DAlembert.v`: the CONVERSE direction. The source-term lemmas `gamma20_lim` and `gamma02_lim` end in `Admitted` (read) | **partial, wrong direction (§4.2)** |
| `ab-sound-speed` | linearized Euler + adiabatic EOS → c² = γp₀/ρ₀ | `Euler/Basic` proves `euler_iff_convectiveEuler` only. `Isentropic.lean` has no theorems. No linearization | none | none | none |
| `ab-klein-gordon-wave` | drop ω₀², ω → ck | No Klein–Gordon (identifier search `KleinGordon` empty) | none | none | none |
| `ab-kg-schrodinger` | non-relativistic limit, ħ/m ↦ c²/ω₀ | none | none | none | none |
| `ab-kg-oscillator` | uniform mode: u_tt = −ω₀²u | `HarmonicOscillator.EquationOfMotion` exists for the conclusion side. No Klein–Gordon | none | none | none |
| `ab-stiff-string` | drop EI y_xxxx | none | none | none | none |

### 3.2 The Mathlib counterpart, measured

The CLT exists at both Mathlib revisions, with an identical statement:

```lean
theorem tendstoInDistribution_inv_sqrt_mul_sum_sub
    (hY : HasLaw Y (gaussianReal 0 Var[X 0; P].toNNReal) P')
    (hX : MemLp (X 0) 2 P) (hindep : iIndepFun X P)
    (hident : ∀ (i : ℕ), IdentDistrib (X i) (X 0) P P) :
    TendstoInDistribution
      (fun (n : ℕ) ω ↦ (√n)⁻¹ * (∑ k ∈ Finset.range n, X k ω - n * P[X 0]))
      atTop Y (fun _ ↦ P) P'
```

**Axioms measured on 2026-09-24.** A scratch probe ran against the existing Physlib `5ad56e24`
checkout, which carries Mathlib `5ed29652`. `#print axioms` gives `[propext, Classical.choice,
Quot.sound]`. An in-file `sorry` control printed `[sorryAx]`. The probe took 211 s. It changed
nothing in the checkout: `git status` showed the same 4 untracked gate files before and after. The
probe ran the in-file control only. The imported-module control was not repeated.

### 3.3 Other systems

**Method.** A read-only subagent searched with web search and web fetch only. It covered:

- Coq/Rocq: Coquelicot and the Boldo et al. wave-equation work;
- the Isabelle AFP: the Physics, Analysis, Probability, and Measure and integration topics;
- HOL Light and HOL4: the work of the Hasan and Tahar groups;
- Mizar, Metamath, ACL2, PVS and the literature.

It found no exact counterpart for any of the 20 bridges.

**Second method.** I re-read the sources that the table depends on:

| Source | What I read | Result |
|---|---|---|
| Coquelicot `examples/DAlembert.v` (`thery/coquelicot` mirror, 7,648 bytes) | The whole file | 8 `Qed`, 2 `Admitted`, 35 `admit`. `alpha_*` and `beta_*` end in `Qed`. `gamma20_lim` and `gamma02_lim`, the source-term part, end in `Admitted`. No lemma combines the parts into "u solves the wave equation". The file shows that the formula is a solution, which is the converse of the bridge |
| Isabelle HOL-Probability `Central_Limit_Theorem` (Isabelle2025-2 library page) | The statement of `central_limit_theorem` | i.i.d. with mean m and variance σ² > 0: `weak_conv_m (λn. distr M borel (λx. (∑i<n. X' i x) / sqrt (n*σ⇧2))) std_normal_distribution` |
| HOL Light `Probability/clt.ml` (`jrh13/hol-light`, 972,801 bytes) | The statement of `INTEGRABLE_CLT` | the normalized sum's CDF converges to `std_normal_cdf` |
| HOL Light `pde/he/heat_conduction.ml` (Deniz and Rashid, 48,711 bytes) | The theorem list and a case-insensitive search | `heat_equation` (definition), `HEAT_SOLUTION_CONVERGENCE`. No match for "steady", "laplac" or "diffus" |
| HOL Light `pde/te/telegrapher_eq.ml` (225,062 bytes) | The definitions | `telegraph_equation_voltage`, `wave_voltage_equation` and phasor forms |

**One agent claim did not survive the second method.** The agent said that `heat_conduction.ml`
calls the heat equation "the diffusion equation" in prose. The file contains no "diffus" at all.
The table does not use that claim.

**Rows marked "(agent)" rest on the agent's reading alone.** None of them changes a result, because
each is "related only".

**What could not be read:**

- The official Coquelicot repository refused access (HTTP 403). So the current master of
  `DAlembert.v` is unverified, and the mirrors may be older.
- Some fetches were truncated or behind a paywall: the Springer pages and the Deniz thesis theorem
  name.
- The Mizar article on the 1D wave equation (Otsuki et al., 2019) came back as unreadable binary.
  From its abstract it treats separation of variables, not the general-solution direction.

## 4. Candidates, fidelity review and cost

### 4.1 The fidelity routes, under the owner's decisions

| Route | Definition (`src/atlas/types.ts`) | Available? |
|---|---|---|
| `two-formalizers` | "two people formalized it independently and agreed" | **No.** One maintainer, no independent human reviewers (owner, 2026-09-23). It becomes available only if an amendment lets model instances count, and then it must be reported as MODEL agreement, as Amendment 6 did for κ |
| `back-translation` | "a reviewer who had not seen the source translated the formal statement back to prose and it matched" | **Only as a MODEL review.** An isolated instance that has not seen the atlas translates the Lean statement to prose, and a second isolated instance compares that prose with the bridge. `scripts/atlas-benchmark-models.mjs` already launches isolated instances. It must be disclosed as a model review (the Amendment 6 and 7 precedent) |
| `sanity-lemmas` | "the statement was instantiated on known cases in `tests/atlas/formal-sanity.test.ts`" | **Yes.** The pendulum reference uses it |

### 4.2 The two partial counterparts in existing libraries

**`ab-walk-diffusion` ↔ the Mathlib CLT.** Take steps X_k = ±1 with probability ½ each, so the mean
is 0 and the variance is 1. Take n = t/Δt steps of size Δx = √(2Dt/n). The walker's position is then
x(t) = √(2Dt) · (√n)⁻¹ Σ X_k. The CLT gives convergence in distribution to √(2Dt) · N(0, 1) =
N(0, 2Dt). The variance 2Dt is the Fick kernel's variance under the bridge's closure D = Δx²/(2Δt).
Isabelle and HOL Light prove the same class of theorem (§3.3), so a system change does not help.

- **It certifies** one preserved property: "the Gaussian long-time profile" with variance 2Dt, at
  one fixed time.
- **It does not certify:**
  - the transformation to Fick's equation, because no heat or diffusion equation exists in Mathlib;
  - WD1's claim about the density at the origin, which needs a LOCAL limit theorem;
  - the multi-time limit (Donsker), which Mathlib does not have.
- **Against the S4.6 standard it does not qualify.** The pendulum reference certifies the
  transformation. This one certifies one property. `formally-proved` is derived for the whole
  bridge, so recording this reference would overstate what is proved.
- **If a ruling allows a property-level reference,** the work is:
  - a sanity-lemma test with three checks:
    - the exact binomial variance nΔx² = 2Dt;
    - a Kolmogorov distance to N(0, 2Dt) that falls as n grows;
    - a negative control with the wrong closure Δx²/Δt;
  - a gate extension: a Mathlib system value and a probe line. The Physlib checkout already holds
    the Mathlib `.olean`.
  - a scope note on the derived tag.

**`ab-wave-dalembert` ↔ Physlib `planeWave_waveEquation`, and Coquelicot `DAlembert.v`.** Both prove
the other direction: a d'Alembert-type formula solves the wave equation. The bridge claims that every
solution has d'Alembert form. The Coq file also leaves its source-term part `Admitted`. S4.6
recorded NO, and nothing found since changes that.

### 4.3 Candidate statements by scope

These were the candidate shapes evaluated in the study. The size estimates describe the
assumptions behind the comparison. For implemented statements, use the manifest linked above.

| Rank | Bridge(s) | Lean statement shape | Certifies | Size |
|---|---|---|---|---|
| 1 | `ab-kg-schrodinger`, `ab-klein-gordon-wave`, `ab-stiff-string`, `ab-telegraph-diffusion`, `ab-telegraph-wave` | Each record's error function has a closed form, for example (√(1 + x²) − 1)/(√(1 + x²) + 1) for KG → Schrödinger. The lemma: the function is monotone on the regime, and its value at the edge equals `delta`. The inequality uses Mathlib (`Real.sqrt`). The Lake project also requires Physlib | **`bound.delta` exactly**, at the level of the dispersion relation. This is more than the pendulum reference certifies. It does not derive the dispersion relation from the PDE | S, each |
| 1a | the same five | Add: a plane wave solves the PDE if and only if ω(k) obeys the dispersion relation | the transformation, from the PDE | M, each |
| 2 | `ab-kg-oscillator` | A spatially uniform solution of u_tt = c²u_xx − ω₀²u solves Physlib's `HarmonicOscillator.EquationOfMotion` with ω = ω₀ | the restriction, in Physlib's own terms | M |
| 3 | `ab-spring-lc`, `ab-damped-rlc` | The time rescaling maps a solution of one oscillator to a solution of the other. Physlib's `(Damped)HarmonicOscillator` states both sides, with the LC circuit as an oscillator with m ↦ L, k ↦ 1/C | the dictionary. The circuit reading stays UPT's claim, because Physlib has no circuit | M |
| 4 | `ab-wave-dalembert` | The missing direction: a C² solution of Physlib's `WaveEquation` in one dimension equals F(x − ct) + G(x + ct) | the bridge's full claim | L |
| — | `ab-heat-laplace` | T″ = 0 with fixed ends gives the linear profile | the steady-state ODE step only. No heat equation exists to restrict | S |
| — | `ab-stokes-einstein`, `ab-heat-diffusion` | A substitution or a relabelling | nearly nothing. The physics is in the premises. **Recommend: do not count these** | trivial |

**Size classes are an ESTIMATE, not a measurement.** No Lean proof has been written in this fleet,
and per-bridge person-hours are NOT MEASURED (Amendment 6). S is a real-number inequality, about
20–80 lines of Lean. M is derivative work through Physlib's `Time` and `EuclideanSpace` types,
about 80–250 lines. L is a PDE change of variables with integration, about 250–600 lines. Each
range can be wrong by a factor of 3.

### 4.4 Calibration of size estimates

The toolchain install, clone, Mathlib cache and build of the probed modules took 9 min 11 s
(2026-09-22, `physlib-build.log`). One axiom probe took 211 s against that checkout
(2026-09-24). The original report links the estimates to these measurements. The rank-1
group comprises five separate dispersion inequalities, each requiring its own fidelity check.

### 4.5 Limits of the result

Of the five references required by the study criterion, the library search supplied one.
Counting the two partial matches as full transformations would still fall short and would
overstate their scope. The other transformations require additional work or evidence beyond
the sources searched here. This conclusion does not constrain subsequent formalizations.
