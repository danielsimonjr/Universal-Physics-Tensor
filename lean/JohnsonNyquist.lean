/-
Copyright (c) 2026 Daniel Simon Jr.
Released under MIT license as described in the file LICENSE.
-/

import lean.AcDrude
import Mathlib.Analysis.SpecialFunctions.ImproperIntegrals
import Mathlib.MeasureTheory.Group.Integral
import Mathlib.MeasureTheory.Integral.DominatedConvergence
import Mathlib.MeasureTheory.Measure.Haar.NormedSpace
import Mathlib.Analysis.Calculus.Deriv.Slope
import Mathlib.Analysis.SpecialFunctions.ExpDeriv
import Mathlib.Tactic.FieldSimp
import Mathlib.Tactic.Positivity
import Mathlib.Tactic.Linarith

/-!
`be-58`. Limit. The classical Johnson–Nyquist spectrum is the low-frequency limit of
the quantum parent.

The catalog encodes `S_V = 4 k_B T R`. The quantum spectrum is a premise, not
a new bridge id:

`S_V^q(ω) = 4 R ℏ ω / (exp(ℏ ω / (k_B T)) − 1)`.

As `ω → 0⁺`, with `k_B T > 0` and `ℏ ≠ 0`, this tends to `4 k_B T R`. The
same expression with `+ 1` in the denominator tends to `0`, so it is not that
limit when `4 k_B T R ≠ 0`. The transition model below derives the fluctuation
and response weights of a Gibbs line. A continuum with finite DC resistance
is a separate physical assumption.
-/

namespace PhysJS.JohnsonNyquist

open Real Filter Topology

/-- Quantum one-sided spectrum `4 R ℏ ω / (exp(ℏ ω / (k_B T)) − 1)`. -/
noncomputable def quantum (R ℏ kB T ω : ℝ) : ℝ :=
  4 * R * ℏ * ω / (exp (ℏ * ω / (kB * T)) - 1)

/-- The same shape with `+ 1` in the denominator. -/
noncomputable def quantumPlus (R ℏ kB T ω : ℝ) : ℝ :=
  4 * R * ℏ * ω / (exp (ℏ * ω / (kB * T)) + 1)

lemma slope_exp (x : ℝ) : slope exp 0 x = (exp x - 1) / x := by
  simp [slope_def_field, exp_zero, sub_zero, div_eq_mul_inv]

/-- `(exp x − 1) / x → 1` as `x → 0`, off the origin. -/
lemma tendsto_exp_sub_one_div :
    Tendsto (fun x : ℝ => (exp x - 1) / x) (𝓝[≠] 0) (𝓝 1) := by
  have h := (hasDerivAt_exp 0).tendsto_slope
  simp only [exp_zero] at h
  refine h.congr' ?_
  filter_upwards with x
  simp [slope_def_field, sub_zero]

/-- `x / (exp x − 1) → 1` as `x → 0`, off the origin. -/
lemma tendsto_div_exp_sub_one :
    Tendsto (fun x : ℝ => x / (exp x - 1)) (𝓝[≠] 0) (𝓝 1) := by
  have hinv := tendsto_exp_sub_one_div.inv₀ one_ne_zero
  simp only [inv_one] at hinv
  refine hinv.congr' ?_
  filter_upwards [self_mem_nhdsWithin] with x hx
  have hx0 : x ≠ 0 := hx
  have hexp : exp x - 1 ≠ 0 := by
    rw [sub_ne_zero, ← exp_zero, ne_eq, exp_eq_exp]
    exact hx0
  field_simp [hx0, hexp]

/-- The classical spectrum is the `ω → 0⁺` limit of the quantum parent.

Covers the limit of `be-58`, not the fluctuation–dissipation theorem. -/
theorem tendsto_classical (R ℏ kB T : ℝ) (hkT : 0 < kB * T) (hℏ : ℏ ≠ 0) :
    Tendsto (quantum R ℏ kB T) (𝓝[>] 0) (𝓝 (4 * kB * T * R)) := by
  have hk0 : kB * T ≠ 0 := hkT.ne'
  let x : ℝ → ℝ := fun ω => ℏ * ω / (kB * T)
  have hx : Tendsto x (𝓝[>] 0) (𝓝[≠] 0) := by
    rw [tendsto_nhdsWithin_iff]
    constructor
    · have hid : Tendsto (fun ω : ℝ => ω) (𝓝[>] 0) (𝓝 0) :=
        tendsto_id.mono_left nhdsWithin_le_nhds
      have hmul := Filter.Tendsto.const_mul ℏ hid
      have hdiv := Filter.Tendsto.mul_const (kB * T)⁻¹ hmul
      simpa [x, mul_zero, zero_mul, div_eq_mul_inv, mul_assoc] using hdiv
    · filter_upwards [self_mem_nhdsWithin] with ω hω
      exact div_ne_zero (mul_ne_zero hℏ (ne_of_gt (Set.mem_Ioi.mp hω))) hk0
  have hratio : Tendsto (fun ω => x ω / (exp (x ω) - 1)) (𝓝[>] 0) (𝓝 1) :=
    tendsto_div_exp_sub_one.comp hx
  have hscale := Filter.Tendsto.const_mul (4 * kB * T * R) hratio
  have hscale' : Tendsto (fun ω => (4 * kB * T * R) * (x ω / (exp (x ω) - 1)))
      (𝓝[>] 0) (𝓝 (4 * kB * T * R)) := by
    simpa [mul_one] using hscale
  refine hscale'.congr' ?_
  filter_upwards [self_mem_nhdsWithin] with ω hω
  unfold quantum x
  have hω0 : ω ≠ 0 := ne_of_gt (Set.mem_Ioi.mp hω)
  field_simp [hk0, hω0]
  exact mul_div_mul_left R (exp (ℏ * ω / (kB * T)) - 1) hk0

/-- Replacing the `− 1` by `+ 1` sends the spectrum to `0`, not to `4 k_B T R`,
whenever that classical value is nonzero. -/
theorem wrong_dictionary_plus_one (R ℏ kB T : ℝ) (hkT : 0 < kB * T) (hR : R ≠ 0) :
    ¬ Tendsto (quantumPlus R ℏ kB T) (𝓝[>] 0) (𝓝 (4 * kB * T * R)) := by
  intro h
  have hk0 : kB * T ≠ 0 := hkT.ne'
  have hid : Tendsto (fun ω : ℝ => ω) (𝓝[>] 0) (𝓝 0) :=
    tendsto_id.mono_left nhdsWithin_le_nhds
  have harg : Tendsto (fun ω => ℏ * ω / (kB * T)) (𝓝[>] 0) (𝓝 0) := by
    have hmul := Filter.Tendsto.const_mul ℏ hid
    have hdiv := Filter.Tendsto.mul_const (kB * T)⁻¹ hmul
    simpa [mul_zero, zero_mul, div_eq_mul_inv, mul_assoc] using hdiv
  have hexp : Tendsto (fun ω => exp (ℏ * ω / (kB * T))) (𝓝[>] 0) (𝓝 1) := by
    simpa [Function.comp_def, exp_zero] using (continuous_exp.tendsto 0).comp harg
  have hden : Tendsto (fun ω => exp (ℏ * ω / (kB * T)) + 1) (𝓝[>] 0) (𝓝 2) := by
    have hadd : Tendsto (fun ω => exp (ℏ * ω / (kB * T)) + 1) (𝓝[>] 0) (𝓝 (1 + 1)) :=
      hexp.add tendsto_const_nhds
    simpa [one_add_one_eq_two] using hadd
  have hnum : Tendsto (fun ω => 4 * R * ℏ * ω) (𝓝[>] 0) (𝓝 0) := by
    simpa [mul_zero, mul_assoc] using Filter.Tendsto.const_mul (4 * R * ℏ) hid
  have hzero : Tendsto (quantumPlus R ℏ kB T) (𝓝[>] 0) (𝓝 0) := by
    have hdiv := hnum.div hden two_ne_zero
    simp only [zero_div] at hdiv
    refine hdiv.congr' ?_
    filter_upwards with ω
    rfl
  have heq : 4 * kB * T * R = 0 := tendsto_nhds_unique h hzero
  have hne : 4 * kB * T * R ≠ 0 := by
    have h4 : 4 * (kB * T) ≠ 0 := mul_ne_zero four_ne_zero hk0
    have : 4 * kB * T * R = 4 * (kB * T) * R := by ring
    rw [this]
    exact mul_ne_zero h4 hR
  exact hne heq

/-! ## Equilibrium noise with the emission convention

For positive ω, let a and b be the two-sided absorption and emission
densities in the convention dω/(2π) = df. Detailed balance (KMS) and
the dissipative linear-response identity constrain *different*
combinations of these densities. See Clerk et al., Rev. Mod. Phys. 82,
1155 (2010), appendix D.3. The following results take those two laws
as inputs. They do not postulate the Bose factor or its classical limit.
-/

/-- One-sided emitted noise per Hz. This also equals the one-sided
symmetrized noise minus its zero-point term. -/
theorem emission_of_balance (R ℏ kB T ω a b : ℝ)
    (hkT : 0 < kB * T) (hh : 0 < ℏ) (hw : 0 < ω)
    (balance : a = exp (ℏ * ω / (kB * T)) * b)
    (response : a - b = 2 * R * ℏ * ω) :
    2 * b = quantum R ℏ kB T ω ∧ a + b - 2 * R * ℏ * ω = 2 * b := by
  have h : 1 < exp (ℏ * ω / (kB * T)) := by
    rw [← exp_zero, exp_lt_exp]
    exact div_pos (mul_pos hh hw) hkT
  constructor
  · unfold quantum
    rw [eq_div_iff (sub_pos.mpr h).ne']
    linarith only [balance, response]
  · linarith only [response]

/-- The premises admit a passive resistor with strictly positive emission.
Using the full symmetrized density instead would include the vacuum term. -/
theorem passive_pair (R ℏ kB T ω : ℝ)
    (hR : 0 < R) (hkT : 0 < kB * T) (hh : 0 < ℏ) (hw : 0 < ω) :
    ∃ a b : ℝ, 0 < b ∧ a = exp (ℏ * ω / (kB * T)) * b ∧
      a - b = 2 * R * ℏ * ω ∧ 2 * b < a + b := by
  let x := exp (ℏ * ω / (kB * T))
  have hd : 0 < x - 1 := by
    apply sub_pos.mpr
    unfold x
    rw [← exp_zero, exp_lt_exp]
    exact div_pos (mul_pos hh hw) hkT
  let b := 2 * R * ℏ * ω / (x - 1)
  have hb : 0 < b := div_pos (by positivity) hd
  have hresp : x * b - b = 2 * R * ℏ * ω := by
    rw [← sub_one_mul]
    exact mul_div_cancel₀ _ hd.ne'
  refine ⟨x * b, b, hb, rfl, hresp, ?_⟩
  have hp : 0 < 2 * R * ℏ * ω := by positivity
  linarith only [hp, hresp]

/-- Apply the existing low-frequency proof and retain its paired
wrong-statistics control on the very same positive resistor. -/
theorem equilibrium_classical (R ℏ kB T : ℝ) (a b : ℝ → ℝ)
    (hR : 0 < R) (hkT : 0 < kB * T) (hh : 0 < ℏ)
    (balance : ∀ ω > 0, a ω = exp (ℏ * ω / (kB * T)) * b ω)
    (response : ∀ ω > 0, a ω - b ω = 2 * R * ℏ * ω) :
    Tendsto (fun ω => 2 * b ω) (𝓝[>] 0) (𝓝 (4 * kB * T * R)) ∧
    ¬ Tendsto (quantumPlus R ℏ kB T) (𝓝[>] 0) (𝓝 (4 * kB * T * R)) := by
  refine ⟨(tendsto_classical R ℏ kB T hkT hh.ne').congr' ?_,
    wrong_dictionary_plus_one R ℏ kB T hkT hR.ne'⟩
  filter_upwards [self_mem_nhdsWithin] with ω hω
  have hw : 0 < ω := Set.mem_Ioi.mp hω
  exact (emission_of_balance R ℏ kB T ω (a ω) (b ω) hkT hh hw
    (balance ω hw) (response ω hw)).1.symm


/-! ## Ordered thermal lines and causal response

Group the transitions of a Hermitian flux operator by positive gap ℏω.
The two orders have the same matrix-element modulus q and opposite
phases. Each coefficient below is a line *mass* with Fourier inversion
measure dν/(2π). Z is the common partition function of the whole system.
-/

open MeasureTheory

/-- Initial-state Gibbs weights in the energy-basis expansion of the correlator. -/
noncomputable def fluxMass {ι : Type*} (s : Finset ι) (E q : ι → ℝ) (Z θ : ℝ) : ℝ :=
  ∑ i ∈ s, exp (-E i / θ) / Z * q i ^ 2

/-- At the paired frequencies the Boltzmann factor follows from the energy gap,
even for multiple transitions with the same frequency. -/
theorem gibbs_balance {ι : Type*} (s : Finset ι) (lo hi q : ι → ℝ) (Z θ ℏ ω : ℝ)
    (gap : ∀ i ∈ s, hi i = lo i + ℏ * ω) :
    fluxMass s lo q Z θ = exp (ℏ * ω / θ) * fluxMass s hi q Z θ := by
  unfold fluxMass
  rw [Finset.mul_sum]
  refine Finset.sum_congr rfl fun i hi' => ?_
  have h : -lo i / θ = ℏ * ω / θ + -hi i / θ := by rw [gap i hi']; ring
  rw [h, exp_add]
  ring

/-- The imaginary part of the ordered two-point function of a pair.
The coefficients X and Y multiply exp(−iωt) and exp(iωt), respectively. -/
noncomputable def orderedIm (X Y ω t : ℝ) : ℝ :=
  X * sin (-(ω * t)) + Y * sin (ω * t)

/-- The real retarded kernel for a perturbation −I(t)Φ, evaluated at t ≥ 0.
The two orders enter through i times the commutator. -/
noncomputable def retarded (X Y ℏ ω t : ℝ) : ℝ :=
  -(orderedIm X Y ω t - orderedIm X Y ω (-t)) / ℏ

/-- Lorentzian centered at c, with positive adiabatic regulator η. -/
noncomputable def line (η c ν : ℝ) : ℝ := η / (η ^ 2 + (ν - c) ^ 2)

/-- Sine transform of the causal commutator. First remove the time cutoff
at fixed positive regulator. The negative-frequency line enters with a minus. -/
theorem causal_transform (X Y ℏ ω η ν : ℝ) (hη : 0 < η) :
    Tendsto (fun B => ∫ t in (0 : ℝ)..B,
      exp (-η * t) * sin (ν * t) * retarded X Y ℏ ω t) atTop
      (𝓝 ((X - Y) / ℏ * (line η ω ν - line η (-ω) ν))) := by
  have h : Tendsto (fun B => (X - Y) / ℏ * (
      (∫ t in (0 : ℝ)..B, exp (-η * t) * cos ((ν - ω) * t)) -
      (∫ t in (0 : ℝ)..B, exp (-η * t) * cos ((ν + ω) * t)))) atTop
      (𝓝 ((X - Y) / ℏ * (line η ω ν - line η (-ω) ν))) := by
    simp only [line, sub_neg_eq_add]
    exact ((AcDrude.cosine_transform η (ν - ω) hη).sub
      (AcDrude.cosine_transform η (ν + ω) hη)).const_mul ((X - Y) / ℏ)
  refine h.congr' ?_
  filter_upwards with B
  have hc (a : ℝ) : Continuous (fun t : ℝ => exp (-η * t) * cos (a * t)) :=
    (continuous_exp.comp (continuous_const.mul continuous_id)).mul
      (continuous_cos.comp (continuous_const.mul continuous_id))
  rw [← intervalIntegral.integral_sub ((hc (ν - ω)).intervalIntegrable 0 B)
    ((hc (ν + ω)).intervalIntegrable 0 B), ← intervalIntegral.integral_const_mul]
  apply intervalIntegral.integral_congr
  intro t _
  simp only [retarded, orderedIm, mul_neg, neg_neg, sin_neg,
    sub_mul, add_mul, cos_sub, cos_add]
  ring

/-- Zoom an integrable kernel into a continuity point of a bounded profile.
The width scale k can be chosen for a line shape or for a Fermi window. -/
theorem profile_limit (g F : ℝ → ℝ) (c k M : ℝ) (hg : Integrable g)
    (hm : Measurable F) (hc : ContinuousAt F c) (hb : ∀ x, ‖F x‖ ≤ M) :
    Tendsto (fun t : ℝ => ∫ x : ℝ, F (c + k * t * x) * g x)
      (𝓝[>] 0) (𝓝 (F c * ∫ x : ℝ, g x)) := by
  rw [← integral_const_mul]
  apply tendsto_integral_filter_of_dominated_convergence (fun x => M * ‖g x‖)
  · refine Eventually.of_forall fun t => ?_
    have h : Continuous (fun x : ℝ => c + k * t * x) :=
      continuous_const.add (continuous_const.mul continuous_id)
    exact (hm.comp h.measurable).aestronglyMeasurable.mul hg.aestronglyMeasurable
  · refine Eventually.of_forall fun t => Eventually.of_forall fun x => ?_
    rw [norm_mul]
    exact mul_le_mul_of_nonneg_right (hb _) (norm_nonneg _)
  · exact hg.norm.const_mul M
  · refine Eventually.of_forall fun x => ?_
    have h : Continuous (fun t : ℝ => c + k * t * x) :=
      continuous_const.add ((continuous_const.mul continuous_id).mul continuous_const)
    have h₀ : Tendsto (fun t : ℝ => c + k * t * x) (𝓝[>] 0) (𝓝 c) := by
      have hn : Tendsto (fun t : ℝ => c + k * t * x) (𝓝 0) (𝓝 c) := by
        simpa using h.tendsto 0
      exact hn.mono_left nhdsWithin_le_nhds
    exact (hc.tendsto.comp h₀).mul_const (g x)

/-- Test the regulated line against any bounded continuous function.
In dν/(2π) each Lorentzian gives *half* a point mass. -/
theorem line_area (F : ℝ → ℝ) (c M : ℝ) (hc : Continuous F) (hb : ∀ x, ‖F x‖ ≤ M) :
    Tendsto (fun η => (∫ ν : ℝ, F ν * line η c ν) / (2 * π))
      (𝓝[>] 0) (𝓝 (F c / 2)) := by
  have h := profile_limit (fun x : ℝ => (1 + x ^ 2)⁻¹) F c 1 M
    integrable_inv_one_add_sq hc.measurable hc.continuousAt hb
  simp only [one_mul, integral_univ_inv_one_add_sq] at h
  have hπ : F c * π / (2 * π) = F c / 2 := by field_simp [pi_pos.ne']
  have ht := h.div_const (2 * π)
  rw [hπ] at ht
  refine ht.congr' ?_
  filter_upwards [self_mem_nhdsWithin] with η hη'
  have hη : 0 < η := Set.mem_Ioi.mp hη'
  have hs := Measure.integral_comp_mul_left (fun t => F (c + t) * line η c (c + t)) η
  rw [abs_of_pos (inv_pos.mpr hη), smul_eq_mul,
    integral_add_left_eq_self (fun t => F t * line η c t) c] at hs
  have hx : (fun x : ℝ => F (c + η * x) * (1 + x ^ 2)⁻¹) =
      fun x => η * (F (c + η * x) * line η c (c + η * x)) := by
    funext x
    simp only [line, add_sub_cancel_left]
    field_simp [hη.ne']
  change (∫ x : ℝ, F (c + η * x) * (1 + x ^ 2)⁻¹) / (2 * π) = _
  rw [hx, integral_const_mul, hs, mul_inv_cancel_left₀ hη.ne']

/-- Multiply Im χ by frequency to get Re Z. This is the positive line's
mass, using the half weight proved in line_area. -/
noncomputable def resistanceMass (X Y ℏ ω : ℝ) : ℝ :=
  ω * ((X - Y) / ℏ) / 2

/-- In the weak limit Re Z has equal mass at both frequencies. Test with
F for which νF(ν) is bounded, in particular any continuous compactly
supported probe. The response is paired line by line as in causal_transform. -/
theorem impedance_limit (X Y ℏ ω M : ℝ) (F : ℝ → ℝ) (hc : Continuous F)
    (hb : ∀ ν, ‖ν * F ν‖ ≤ M) :
    Tendsto (fun η : ℝ => (X - Y) / ℏ * (
      (∫ ν : ℝ, ν * F ν * line η ω ν) / (2 * π) -
      (∫ ν : ℝ, ν * F ν * line η (-ω) ν) / (2 * π)))
      (𝓝[>] 0) (𝓝 (resistanceMass X Y ℏ ω * (F ω + F (-ω)))) := by
  have h (c : ℝ) := line_area (fun ν => ν * F ν) c M (continuous_id.mul hc) hb
  rw [show resistanceMass X Y ℏ ω * (F ω + F (-ω)) =
    (X - Y) / ℏ * (ω * F ω / 2 - -ω * F (-ω) / 2) by unfold resistanceMass; ring]
  exact ((h ω).sub (h (-ω))).const_mul ((X - Y) / ℏ)

/-- V = dΦ/dt multiplies each flux mass by ω². With both fluctuation
and response computed from the same Gibbs sum, no spectral identity
is needed as an input. The result is a line area, not a DC resistance. -/
theorem gibbs_emission {ι : Type*} (s : Finset ι) (lo hi q : ι → ℝ) (Z ℏ kB T ω : ℝ)
    (hkT : 0 < kB * T) (hh : 0 < ℏ) (hw : 0 < ω)
    (gap : ∀ i ∈ s, hi i = lo i + ℏ * ω) :
    let X := fluxMass s lo q Z (kB * T)
    let Y := fluxMass s hi q Z (kB * T)
    2 * (ω ^ 2 * Y) = quantum (resistanceMass X Y ℏ ω) ℏ kB T ω := by
  let X := fluxMass s lo q Z (kB * T)
  let Y := fluxMass s hi q Z (kB * T)
  have h : X = exp (ℏ * ω / (kB * T)) * Y :=
    gibbs_balance s lo hi q Z (kB * T) ℏ ω gap
  refine (emission_of_balance (resistanceMass X Y ℏ ω) ℏ kB T ω
    (ω ^ 2 * X) (ω ^ 2 * Y) hkT hh hw ?_ ?_).1
  · rw [h]
    ring
  · unfold resistanceMass
    field_simp [hh.ne']

/-- A continuum with an Ohmic DC limit can have frequency-dependent
resistance. A finite set of isolated lines does not justify this assumption. -/
theorem ohmic_limit (R : ℝ → ℝ) (R₀ ℏ kB T : ℝ) (hkT : 0 < kB * T)
    (hh : 0 < ℏ) (hR : Tendsto R (𝓝[>] 0) (𝓝 R₀)) :
    Tendsto (fun ω => quantum (R ω) ℏ kB T ω) (𝓝[>] 0) (𝓝 (4 * kB * T * R₀)) := by
  have h := hR.mul (tendsto_classical 1 ℏ kB T hkT hh.ne')
  rw [show R₀ * (4 * kB * T * 1) = 4 * kB * T * R₀ by ring] at h
  refine h.congr' ?_
  filter_upwards with ω
  unfold quantum
  ring

/-- A thermally occupied, coupled transition has positive emission. Swapping
the two orders reverses the sign of the dissipation and using the whole
symmetrized line overcounts the emitted noise. -/
theorem order_control {ι : Type*} (s : Finset ι) (lo hi q : ι → ℝ) (Z θ ℏ ω : ℝ)
    (hZ : 0 < Z) (hθ : 0 < θ) (hh : 0 < ℏ) (hw : 0 < ω)
    (gap : ∀ i ∈ s, hi i = lo i + ℏ * ω) (coupled : ∃ i ∈ s, q i ≠ 0) :
    let X := fluxMass s lo q Z θ
    let Y := fluxMass s hi q Z θ
    0 < Y ∧ 0 < resistanceMass X Y ℏ ω ∧ resistanceMass Y X ℏ ω < 0 ∧
      2 * (ω ^ 2 * Y) < ω ^ 2 * (X + Y) := by
  let X := fluxMass s lo q Z θ
  let Y := fluxMass s hi q Z θ
  have hy : 0 < Y := by
    obtain ⟨j, hj, hq⟩ := coupled
    exact Finset.sum_pos' (fun i _ => mul_nonneg (div_pos (exp_pos _) hZ).le (sq_nonneg _))
      ⟨j, hj, mul_pos (div_pos (exp_pos _) hZ) (sq_pos_of_ne_zero hq)⟩
  have hgt : 1 < exp (ℏ * ω / θ) := by
    rw [← exp_zero, exp_lt_exp]
    exact div_pos (mul_pos hh hw) hθ
  have hxy : Y < X := by
    have h : X = exp (ℏ * ω / θ) * Y := gibbs_balance s lo hi q Z θ ℏ ω gap
    rw [h]
    exact lt_mul_of_one_lt_left hy hgt
  refine ⟨hy, ?_, ?_, ?_⟩
  · exact div_pos (mul_pos hw (div_pos (sub_pos.mpr hxy) hh)) two_pos
  · exact div_neg_of_neg_of_pos
      (mul_neg_of_pos_of_neg hw (div_neg_of_neg_of_pos (sub_neg.mpr hxy) hh)) two_pos
  · rw [← mul_assoc, mul_comm (2 : ℝ), mul_assoc]
    exact mul_lt_mul_of_pos_left (by linarith only [hxy]) (sq_pos_of_pos hw)

end PhysJS.JohnsonNyquist
