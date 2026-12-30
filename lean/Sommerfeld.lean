/-
Copyright (c) 2026 Daniel Simon Jr.
Released under MIT license as described in the file LICENSE.
-/

import Mathlib.Analysis.SpecialFunctions.Gamma.Basic
import Mathlib.Analysis.SpecificLimits.Normed
import Mathlib.MeasureTheory.Integral.DominatedConvergence
import Mathlib.MeasureTheory.Integral.IntegralEqImproper
import Mathlib.MeasureTheory.Measure.Lebesgue.Integral
import Mathlib.NumberTheory.ZetaValues
import Mathlib.Topology.Algebra.InfiniteSum.NatInt
import lean.KelvinRelation
import lean.JohnsonNyquist
import Mathlib.Analysis.Calculus.Deriv.Inv
import Mathlib.Analysis.SpecialFunctions.ExpDeriv
import Mathlib.Tactic.FieldSimp
import Mathlib.Tactic.Linarith
import Mathlib.Tactic.Ring

/-!
`be-61`. Derivation step. The Sommerfeld coefficient, not the transport law.

```
∫_ℝ x² e^x / (1 + e^x)² dx = π²/3
```

That factor is the `π²/3` in the encoded Lorenz number. The integrand is
even, so the half-line integral is half of `π²/3`. Claiming the half-line
equals `π²/3` fails. The separate transport calculation below specifies the
elastic relaxation-time model in which the degenerate limit follows.
-/

namespace PhysJS.Sommerfeld

open Real MeasureTheory Filter Set

/-- Integrand `x² e^x / (1 + e^x)²`. -/
noncomputable def integrand (x : ℝ) : ℝ :=
  x ^ 2 * exp x / (1 + exp x) ^ 2

/-- Series term `n (-1)^{n+1} x² e^{-n x}`. -/
noncomputable def seriesTerm (n : ℕ) (x : ℝ) : ℝ :=
  (n : ℝ) * (-1 : ℝ) ^ (n + 1) * x ^ 2 * exp (-(n : ℝ) * x)

lemma fermi_neg (x : ℝ) :
    exp (-x) / (1 + exp (-x)) ^ 2 = exp x / (1 + exp x) ^ 2 := by
  rw [exp_neg]
  field_simp
  ring

lemma integrand_even (x : ℝ) : integrand (-x) = integrand x := by
  unfold integrand
  rw [neg_sq, ← mul_div, ← mul_div, fermi_neg]

lemma seriesTerm_tsum {x : ℝ} (hx : 0 < x) : ∑' n : ℕ, seriesTerm n x = integrand x := by
  let r : ℝ := -exp (-x)
  have hr : ‖r‖ < 1 := by
    rw [norm_neg, Real.norm_of_nonneg (exp_pos _).le]
    exact (exp_lt_one_iff).2 (neg_lt_zero.mpr hx)
  have hgeom : ∑' n : ℕ, (n : ℝ) * r ^ n = r / (1 - r) ^ 2 :=
    tsum_coe_mul_geometric_of_norm_lt_one hr
  have hpow : ∀ n : ℕ, r ^ n = (-1 : ℝ) ^ n * exp (-((n : ℝ) * x)) := by
    intro n
    rw [show r = (-1) * exp (-x) by simp [r], mul_pow, ← exp_nat_mul, mul_neg]
  have hclosed : ∑' n : ℕ, (n : ℝ) * (-1 : ℝ) ^ n * exp (-((n : ℝ) * x)) =
      -(exp (-x) / (1 + exp (-x)) ^ 2) := by
    have hfun : (fun n : ℕ => (n : ℝ) * r ^ n) =
        fun n : ℕ => (n : ℝ) * (-1 : ℝ) ^ n * exp (-((n : ℝ) * x)) := by
      funext n
      rw [hpow n, mul_assoc]
    rw [← hfun, hgeom]
    simp only [r, sub_neg_eq_add, ← neg_div]
  have hsign : ∀ n : ℕ, seriesTerm n x =
      x ^ 2 * -((n : ℝ) * (-1 : ℝ) ^ n * exp (-((n : ℝ) * x))) := by
    intro n
    simp only [seriesTerm]
    rw [show exp (-(n : ℝ) * x) = exp (-((n : ℝ) * x)) by congr 1; ring]
    ring
  have hsum : ∑' n : ℕ, seriesTerm n x =
      x ^ 2 * -(∑' n : ℕ, (n : ℝ) * (-1 : ℝ) ^ n * exp (-((n : ℝ) * x))) := by
    simp_rw [hsign]
    rw [tsum_mul_left, tsum_neg]
  rw [hsum, hclosed, neg_neg, fermi_neg, mul_div, integrand]

lemma integral_sq_exp (n : ℕ) (hn : n ≠ 0) :
    ∫ x in Ioi (0 : ℝ), x ^ 2 * exp (-((n : ℝ) * x)) =
      (1 / (n : ℝ)) ^ 3 * Gamma 3 := by
  have hn0 : 0 < (n : ℝ) := by exact_mod_cast Nat.pos_of_ne_zero hn
  have hcongr : ∫ x in Ioi (0 : ℝ), x ^ 2 * exp (-((n : ℝ) * x)) =
      ∫ x in Ioi (0 : ℝ), x ^ ((3 : ℝ) - 1) * exp (-((n : ℝ) * x)) := by
    refine setIntegral_congr_fun measurableSet_Ioi fun x hx => ?_
    rw [show (3 : ℝ) - 1 = 2 by norm_num, rpow_two]
  rw [hcongr, integral_rpow_mul_exp_neg_mul_Ioi (a := 3) (r := (n : ℝ)) (by norm_num) hn0]
  rw [show (3 : ℝ) = ((3 : ℕ) : ℝ) by norm_num, rpow_natCast]

lemma gamma_three : Gamma 3 = 2 := by
  simp [Nat.factorial]

lemma integrable_sq_exp (n : ℕ) (hn : n ≠ 0) :
    IntegrableOn (fun x : ℝ => x ^ 2 * exp (-(n : ℝ) * x)) (Ioi 0) := by
  have hn0 : 0 < (n : ℝ) := by exact_mod_cast Nat.pos_of_ne_zero hn
  have hG : IntegrableOn (fun t : ℝ => exp (-t) * t ^ ((3 : ℝ) - 1)) (Ioi 0) :=
    GammaIntegral_convergent (by norm_num : (0 : ℝ) < 3)
  have hG0 : IntegrableOn (fun t : ℝ => exp (-t) * t ^ ((3 : ℝ) - 1))
      (Ioi ((n : ℝ) * 0)) := by
    simpa [mul_zero] using hG
  have hscale : IntegrableOn (fun x : ℝ =>
      exp (-((n : ℝ) * x)) * ((n : ℝ) * x) ^ ((3 : ℝ) - 1)) (Ioi 0) :=
    (integrableOn_Ioi_comp_mul_left_iff
      (fun t => exp (-t) * t ^ ((3 : ℝ) - 1)) (0 : ℝ) (a := (n : ℝ)) hn0).2 hG0
  have hmul : IntegrableOn (fun x : ℝ =>
      ((n : ℝ) ^ 2)⁻¹ * (exp (-((n : ℝ) * x)) * ((n : ℝ) * x) ^ ((3 : ℝ) - 1))) (Ioi 0) :=
    hscale.const_mul ((n : ℝ) ^ 2)⁻¹
  refine IntegrableOn.congr_fun hmul (fun x hx => ?_) measurableSet_Ioi
  rw [show (3 : ℝ) - 1 = 2 by norm_num, rpow_two, mul_pow]
  field_simp

lemma integral_seriesTerm (n : ℕ) :
    ∫ x in Ioi (0 : ℝ), seriesTerm n x =
      if n = 0 then 0 else 2 * (-1 : ℝ) ^ (n + 1) / (n : ℝ) ^ 2 := by
  by_cases hn : n = 0
  · simp [hn, seriesTerm]
  · simp only [hn, ite_false]
    have hfun : (fun x => seriesTerm n x) =
        fun x => ((n : ℝ) * (-1 : ℝ) ^ (n + 1)) * (x ^ 2 * exp (-((n : ℝ) * x))) := by
      funext x
      simp only [seriesTerm, neg_mul]
      ring
    rw [hfun, integral_const_mul, integral_sq_exp n hn, gamma_three]
    field_simp

lemma integral_norm_seriesTerm (n : ℕ) :
    ∫ x in Ioi (0 : ℝ), ‖seriesTerm n x‖ =
      if n = 0 then 0 else 2 / (n : ℝ) ^ 2 := by
  by_cases hn : n = 0
  · simp [hn, seriesTerm]
  · simp only [hn, ite_false]
    have hcongr : (fun x => ‖seriesTerm n x‖) =ᵐ[volume.restrict (Ioi 0)]
        fun x => (n : ℝ) * (x ^ 2 * exp (-((n : ℝ) * x))) := by
      refine (ae_restrict_mem measurableSet_Ioi).mono fun x hx => ?_
      simp only [seriesTerm, Real.norm_eq_abs]
      have hsign : |(-1 : ℝ) ^ (n + 1)| = 1 := by simp
      rw [show exp (-(n : ℝ) * x) = exp (-((n : ℝ) * x)) by congr 1; ring]
      rw [abs_mul, abs_mul, abs_mul, hsign, abs_of_nonneg (Nat.cast_nonneg n),
        abs_of_nonneg (sq_nonneg x), abs_of_nonneg (exp_pos _).le]
      ring
    rw [integral_congr_ae hcongr, integral_const_mul, integral_sq_exp n hn, gamma_three]
    field_simp

lemma summable_integral_norm :
    Summable fun n : ℕ => ∫ x in Ioi (0 : ℝ), ‖seriesTerm n x‖ := by
  have hζ : Summable fun n : ℕ => (1 : ℝ) / (n : ℝ) ^ 2 := hasSum_zeta_two.summable
  refine Summable.of_norm_bounded (hζ.mul_left 2) fun n => ?_
  rw [Real.norm_eq_abs, integral_norm_seriesTerm]
  by_cases hn : n = 0
  · simp [hn]
  · simp only [hn, ite_false]
    have hpos : 0 < 2 / (n : ℝ) ^ 2 := by
      exact div_pos (by norm_num) (sq_pos_of_pos (by exact_mod_cast Nat.pos_of_ne_zero hn))
    rw [abs_of_pos hpos]
    exact le_of_eq (by rw [← Nat.cast_pow]; ring)

/-- `∑ (-1)^n / (n + 1)² = π²/12`, from `∑ 1/n² = π²/6`. -/
lemma hasSum_alternating_inv_sq :
    HasSum (fun n : ℕ => (-1 : ℝ) ^ n / ((n + 1 : ℕ) : ℝ) ^ 2) (π ^ 2 / 12) := by
  let f : ℕ → ℝ := fun n => (1 : ℝ) / (n : ℝ) ^ 2
  have hζ : HasSum f (π ^ 2 / 6) := hasSum_zeta_two
  have hsum : Summable f := hζ.summable
  have hzero : f 0 = 0 := by simp [f]
  have heven_eq : ∀ k, f (2 * k) = (1 / 4) * f k := by
    intro k
    by_cases hk : k = 0
    · simp [f, hk]
    · have hk' : (k : ℝ) ≠ 0 := by exact_mod_cast hk
      simp only [f]
      field_simp [hk']
      rw [Nat.cast_mul]
      ring
  have heven : HasSum (fun k : ℕ => f (2 * k)) (π ^ 2 / 24) := by
    have hmul : HasSum (fun k : ℕ => (1 / 4) * f k) ((1 / 4) * (π ^ 2 / 6)) :=
      hζ.mul_left (1 / 4)
    convert hmul using 1
    · ext k
      exact heven_eq k
    · ring
  have hinj_odd : Function.Injective fun k : ℕ => 2 * k + 1 :=
    (add_left_injective 1).comp (mul_right_injective₀ (by decide : (2 : ℕ) ≠ 0))
  have hodd_sum : Summable fun k : ℕ => f (2 * k + 1) := hsum.comp_injective hinj_odd
  have hodd_tsum : ∑' k : ℕ, f (2 * k + 1) = π ^ 2 / 8 := by
    have hjoin := heven.even_add_odd hodd_sum.hasSum
    have hvals : π ^ 2 / 6 = π ^ 2 / 24 + ∑' k : ℕ, f (2 * k + 1) := by
      simpa [hζ.tsum_eq] using hjoin.tsum_eq
    linarith
  have heven_shift : ∑' k : ℕ, f (2 * (k + 1)) = π ^ 2 / 24 := by
    have hg : Summable fun k : ℕ => f (2 * k) := heven.summable
    have hsplit := hg.tsum_eq_zero_add
    rw [heven.tsum_eq, hzero, zero_add] at hsplit
    exact hsplit.symm
  let φ : ℕ → ℝ := fun n => (-1 : ℝ) ^ n / ((n + 1 : ℕ) : ℝ) ^ 2
  have hφ_even : ∀ k, φ (2 * k) = f (2 * k + 1) := by
    intro k
    simp [φ, f, (even_two.mul_right k).neg_pow]
  have hφ_odd : ∀ k, φ (2 * k + 1) = -f (2 * (k + 1)) := by
    intro k
    have hpow : (-1 : ℝ) ^ (2 * k + 1) = -1 := by
      rw [pow_succ]
      simp [(even_two.mul_right k).neg_pow]
    have hindex : 2 * k + 1 + 1 = 2 * (k + 1) := by omega
    simp only [φ, f, hpow, hindex, neg_div]
  have hEven : HasSum (fun k : ℕ => φ (2 * k)) (π ^ 2 / 8) := by
    have hcongr : (fun k : ℕ => φ (2 * k)) = fun k => f (2 * k + 1) := by
      funext k
      exact hφ_even k
    simpa [hcongr, hodd_tsum] using hodd_sum.hasSum
  have hOddFun : Summable fun k : ℕ => φ (2 * k + 1) := by
    have hshift : Summable fun k : ℕ => f (2 * (k + 1)) :=
      (summable_nat_add_iff 1).2 heven.summable
    simpa [hφ_odd] using hshift.neg
  have hOdd : HasSum (fun k : ℕ => φ (2 * k + 1)) (-(π ^ 2 / 24)) := by
    rw [hOddFun.hasSum_iff]
    have hfun : (fun k : ℕ => φ (2 * k + 1)) = fun k => -f (2 * (k + 1)) := by
      funext k
      exact hφ_odd k
    rw [hfun, tsum_neg, heven_shift]
  convert hEven.even_add_odd hOdd using 1
  ring

lemma coeff_summable : Summable fun n : ℕ =>
    if n = 0 then (0 : ℝ) else 2 * (-1 : ℝ) ^ (n + 1) / (n : ℝ) ^ 2 := by
  have hζ : Summable fun n : ℕ => (1 : ℝ) / (n : ℝ) ^ 2 := hasSum_zeta_two.summable
  refine Summable.of_norm_bounded (hζ.mul_left 2) fun n => ?_
  rw [Real.norm_eq_abs]
  by_cases hn : n = 0
  · simp [hn]
  · simp only [hn, ite_false, abs_mul, abs_div, abs_pow, abs_neg, abs_one, one_pow]
    rw [abs_of_nonneg (by norm_num : (0 : ℝ) ≤ 2), abs_of_nonneg (Nat.cast_nonneg n)]
    exact le_of_eq (by ring)

lemma coeff_tsum :
    ∑' n : ℕ, (if n = 0 then (0 : ℝ) else 2 * (-1 : ℝ) ^ (n + 1) / (n : ℝ) ^ 2) =
      π ^ 2 / 6 := by
  let g : ℕ → ℝ := fun n => if n = 0 then 0 else 2 * (-1 : ℝ) ^ (n + 1) / (n : ℝ) ^ 2
  have hg : Summable g := coeff_summable
  have hsplit := hg.tsum_eq_zero_add
  have h0 : g 0 = 0 := by simp [g]
  have htail : ∀ n : ℕ, g (n + 1) = 2 * (-1 : ℝ) ^ n / ((n + 1 : ℕ) : ℝ) ^ 2 := by
    intro n
    have hn : n + 1 ≠ 0 := Nat.succ_ne_zero n
    simp only [g, hn, ite_false]
    have hpow : (-1 : ℝ) ^ (n + 1 + 1) = (-1 : ℝ) ^ n := by
      rw [show n + 1 + 1 = n + 2 by omega, pow_add, pow_two]
      simp
    have hcast : ((n + 1 : ℕ) : ℝ) = (n : ℝ) + 1 := by push_cast; ring
    rw [hpow, hcast]
  rw [h0, zero_add] at hsplit
  have htsum : ∑' n : ℕ, g (n + 1) = π ^ 2 / 6 := by
    have hfun : (fun n : ℕ => g (n + 1)) =
        fun n : ℕ => 2 * ((-1 : ℝ) ^ n / ((n + 1 : ℕ) : ℝ) ^ 2) := by
      funext n
      rw [htail]
      ring
    rw [hfun, tsum_mul_left, hasSum_alternating_inv_sq.tsum_eq]
    ring
  change ∑' n : ℕ, g n = π ^ 2 / 6
  rw [hsplit, htsum]

lemma integral_half :
    ∫ x in Ioi (0 : ℝ), integrand x = π ^ 2 / 6 := by
  have hterm : ∀ n : ℕ, IntegrableOn (seriesTerm n) (Ioi 0) := by
    intro n
    by_cases hn : n = 0
    · rw [hn]
      unfold seriesTerm
      simp only [Nat.cast_zero, zero_mul]
      exact integrableOn_zero
    · have hsq := integrable_sq_exp n hn
      refine IntegrableOn.congr_fun (hsq.const_mul ((n : ℝ) * (-1 : ℝ) ^ (n + 1)))
          (fun x _ => ?_) measurableSet_Ioi
      simp only [seriesTerm, neg_mul]
      ring
  have hswap := integral_tsum_of_summable_integral_norm (μ := volume.restrict (Ioi (0 : ℝ)))
    hterm summable_integral_norm
  have hpoint : (fun x => ∑' n : ℕ, seriesTerm n x) =ᵐ[volume.restrict (Ioi 0)] integrand := by
    refine (ae_restrict_mem measurableSet_Ioi).mono fun x hx => ?_
    exact seriesTerm_tsum hx
  rw [integral_congr_ae hpoint] at hswap
  have hsum : ∑' n : ℕ, ∫ x in Ioi (0 : ℝ), seriesTerm n x = π ^ 2 / 6 := by
    simp_rw [integral_seriesTerm]
    exact coeff_tsum
  simpa [hsum] using hswap.symm

lemma integrableOn_half : IntegrableOn integrand (Ioi 0) := by
  by_contra h
  have : ∫ x in Ioi (0 : ℝ), integrand x = 0 := integral_undef h
  rw [integral_half] at this
  have hπ : 0 < π ^ 2 := by positivity
  linarith

lemma integrableOn_left : IntegrableOn integrand (Iic 0) := by
  rw [← (Measure.measurePreserving_neg (volume : Measure ℝ)).integrableOn_comp_preimage
      (Homeomorph.neg ℝ).measurableEmbedding]
  simp_rw [Function.comp_def, integrand_even, neg_preimage, neg_Iic, neg_zero]
  exact (integrableOn_Ici_iff_integrableOn_Ioi).2 integrableOn_half

lemma integral_eq_two_half :
    ∫ x, integrand x = 2 * ∫ x in Ioi (0 : ℝ), integrand x := by
  rw [← setIntegral_univ, ← Iic_union_Ioi (a := 0),
    setIntegral_union (Iic_disjoint_Ioi le_rfl) measurableSet_Ioi
      integrableOn_left integrableOn_half]
  have hleft : ∫ x in Iic (0 : ℝ), integrand x = ∫ x in Ioi (0 : ℝ), integrand x := by
    have hswap : ∫ x in Iic (0 : ℝ), integrand x = ∫ x in Iic (0 : ℝ), integrand (-x) := by
      refine setIntegral_congr_fun measurableSet_Iic fun x _ => ?_
      exact (integrand_even x).symm
    rw [hswap, integral_comp_neg_Iic, neg_zero]
  rw [hleft]
  ring

/-- The Sommerfeld integral. The half-line value is half of `π²/3`.

Covers the derivation step of `be-61`. Not the transport law. -/
theorem integral_eq :
    ∫ x : ℝ, x ^ 2 * exp x / (1 + exp x) ^ 2 = π ^ 2 / 3 := by
  calc
    ∫ x, x ^ 2 * exp x / (1 + exp x) ^ 2 = ∫ x, integrand x := by simp [integrand]
    _ = 2 * ∫ x in Ioi (0 : ℝ), integrand x := integral_eq_two_half
    _ = 2 * (π ^ 2 / 6) := by rw [integral_half]
    _ = π ^ 2 / 3 := by ring

/-- The half-line integral is not `π²/3`. -/
theorem wrong_dictionary_half_line :
    ∫ x in Ioi (0 : ℝ), x ^ 2 * exp x / (1 + exp x) ^ 2 ≠ π ^ 2 / 3 := by
  have hhalf : ∫ x in Ioi (0 : ℝ), x ^ 2 * exp x / (1 + exp x) ^ 2 = π ^ 2 / 6 := by
    simpa [integrand] using integral_half
  rw [hhalf]
  intro h
  have : (π ^ 2) / 6 = (π ^ 2) / 3 := h
  have hπ : π ^ 2 ≠ 0 := (sq_pos_of_pos pi_pos).ne'
  field_simp [hπ] at this
  linarith

/-! ## Open-circuit electronic heat transport

Use moment variables mₙ = Lₙ/(k_B T)ⁿ, where Lₙ are the transport
moments of the *same* elastic channel. The driving thermal gradient
is set to one and E is the compensating electrochemical field. Take
e to be a signed nonzero charge. An electronic conductivity measured
at zero current must include the thermoelectric subtraction.
-/

noncomputable def lorenz (kB e m₀ m₁ m₂ : ℝ) : ℝ :=
  (kB / e) ^ 2 * (m₂ / m₀ - (m₁ / m₀) ^ 2)

/-- Eliminate the field from the coupled charge and heat currents.
No vanishing first moment is assumed. -/
theorem open_circuit (kB e T m₀ m₁ m₂ E : ℝ)
    (he : e ≠ 0) (hT : 0 < T) (hm : 0 < m₀)
    (zeroCurrent : KelvinRelation.electricCurrent (e ^ 2 * m₀ * T)
      (e * kB * m₁ * T ^ 2) T E 1 = 0) :
    -KelvinRelation.heatCurrent (e * kB * m₁ * T ^ 2) (kB ^ 2 * m₂ * T ^ 3) T E 1 /
      (e ^ 2 * m₀ * T) = lorenz kB e m₀ m₁ m₂ := by
  have hL : e ^ 2 * m₀ * T ≠ 0 := mul_ne_zero (mul_ne_zero (pow_ne_zero 2 he) hm.ne') hT.ne'
  have hE := KelvinRelation.open_circuit_seebeck _ _ _ _ _ hT.ne' hL one_ne_zero zeroCurrent
  rw [div_one] at hE
  rw [hE]
  unfold KelvinRelation.heatCurrent lorenz
  field_simp [he, hT.ne', hm.ne']
  ring

open Topology

/-- Elastic degenerate limit, conditional on convergence of the reduced
moments. The coefficient in the second moment is the actual Fermi integral.
In particular, no value for the limiting Lorenz ratio is a hypothesis. -/
theorem degenerate_limit (kB e A : ℝ) (m₀ m₁ m₂ : ℝ → ℝ)
    (he : e ≠ 0) (hA : 0 < A)
    (h₀ : Tendsto m₀ (𝓝[>] 0) (𝓝 A))
    (h₁ : Tendsto m₁ (𝓝[>] 0) (𝓝 0))
    (h₂ : Tendsto m₂ (𝓝[>] 0)
      (𝓝 (A * ∫ x : ℝ, x ^ 2 * exp x / (1 + exp x) ^ 2))) :
    Tendsto (fun T => lorenz kB e (m₀ T) (m₁ T) (m₂ T))
      (𝓝[>] 0) (𝓝 (π ^ 2 / 3 * (kB / e) ^ 2)) := by
  rw [integral_eq] at h₂
  have h := ((h₂.div h₀ hA.ne').sub ((h₁.div h₀ hA.ne').pow 2)).const_mul ((kB / e) ^ 2)
  have hvalue : (kB / e) ^ 2 * (A * (π ^ 2 / 3) / A - (0 / A) ^ 2) =
      π ^ 2 / 3 * (kB / e) ^ 2 := by
    field_simp [he, hA.ne']
    ring
  rw [hvalue] at h
  exact h

/-- Symmetric flat transport realizes the coefficient. For two equally
weighted transport energies x=0,2, the first moment is 1 and the second
moment is 2. Omitting the field correction predicts twice the true ratio. -/
theorem moment_controls (kB e : ℝ) (hk : 0 < kB) (he : e ≠ 0) :
    lorenz kB e 1 0 (∫ x : ℝ, x ^ 2 * exp x / (1 + exp x) ^ 2) =
      π ^ 2 / 3 * (kB / e) ^ 2 ∧
    lorenz kB e 1 1 2 ≠ (kB / e) ^ 2 * 2 := by
  rw [integral_eq]
  unfold lorenz
  constructor
  · ring
  · have h : (kB / e) ^ 2 ≠ 0 := pow_ne_zero 2 (div_ne_zero hk.ne' he)
    intro hwrong
    apply h
    linarith only [hwrong]


/-! ## Elastic response in the relaxation-time approximation

Take the common electronic channel Σ(E) = D(E) v(E)² τ(E) along one axis
with the chemical potential μ fixed in its conducting interior. The
reduced energy is x = (E−μ)/(k_B T). Work with signed, nonzero charge.
-/

/-- Minus the derivative of Fermi occupation with respect to reduced energy. -/
noncomputable def window (x : ℝ) : ℝ := exp x / (1 + exp x) ^ 2

theorem occupation_derivative (x : ℝ) :
    HasDerivAt (fun u : ℝ => (1 + exp u)⁻¹) (-window x) x := by
  have h : HasDerivAt (fun u : ℝ => 1 + exp u) (exp x) x :=
    (hasDerivAt_exp x).const_add 1
  rw [window, ← neg_div]
  exact h.inv (by change 1 + exp x ≠ 0; positivity)

/-- On a shell of density D with velocity v and lifetime τ the steady
linearized Boltzmann equation fixes the particle flux. E is the generalized
electric field, G the temperature gradient. The factor k_B T is dE/dx. -/
theorem relaxation_flux (D v τ δ x kB T e E G : ℝ) (hτ : 0 < τ) (hθ : 0 < kB * T)
    (steady : v * (-window x / (kB * T)) * (e * E - kB * x * G) = -δ / τ) :
    D * v * δ * (kB * T) =
      D * v ^ 2 * τ * window x * (e * E - kB * x * G) := by
  rw [eq_div_iff hτ.ne'] at steady
  have hd : δ = -(v * (-window x / (kB * T)) * (e * E - kB * x * G) * τ) := by
    rw [steady, neg_neg]
  rw [hd]
  have hk : kB ≠ 0 := left_ne_zero_of_mul hθ.ne'
  have ht : T ≠ 0 := right_ne_zero_of_mul hθ.ne'
  field_simp [hk, ht]

/-- The Fermi window has unit mass. Use the primitive 1−f and the
vanishing tail of f. -/
theorem window_unit : Integrable window ∧ (∫ x : ℝ, window x) = 1 := by
  let P : ℝ → ℝ := fun x => 1 - (1 + exp x)⁻¹
  have hderiv (x : ℝ) : HasDerivAt P (window x) x := by
    have h := (occupation_derivative x).const_sub (1 : ℝ)
    rw [neg_neg] at h
    exact h
  have htop : Tendsto P atTop (𝓝 1) := by
    have ha : Tendsto (fun x : ℝ => 1 + exp x) atTop atTop :=
      tendsto_atTop_mono (fun x => le_add_of_nonneg_left zero_le_one) tendsto_exp_atTop
    have h := (tendsto_const_nhds (x := (1 : ℝ))).sub ha.inv_tendsto_atTop
    rw [sub_zero] at h
    exact h
  have hn (x : ℝ) : 0 ≤ window x := by unfold window; positivity
  have hp : IntegrableOn window (Ioi 0) :=
    integrableOn_Ioi_deriv_of_nonneg' (fun x _ => hderiv x) (fun x _ => hn x) htop
  have hneg : IntegrableOn window (Iic 0) := by
    rw [← (Measure.measurePreserving_neg (volume : Measure ℝ)).integrableOn_comp_preimage
      (Homeomorph.neg ℝ).measurableEmbedding]
    simp_rw [Function.comp_def, window, fermi_neg, neg_preimage, neg_Iic, neg_zero]
    exact (integrableOn_Ici_iff_integrableOn_Ioi).2 hp
  have hbot : Tendsto P atBot (𝓝 0) := by
    have ha : Tendsto (fun x : ℝ => 1 + exp x) atBot (𝓝 (1 + 0)) :=
      tendsto_const_nhds.add tendsto_exp_atBot
    have h := (tendsto_const_nhds (x := (1 : ℝ))).sub (ha.inv₀ (by norm_num))
    norm_num at h
    exact h
  have hi : Integrable window := by
    rw [← integrableOn_univ, ← Iic_union_Ioi (a := 0)]
    exact hneg.union hp
  exact ⟨hi, (integral_of_hasDerivAt_of_tendsto hderiv hi hbot htop).trans (sub_zero 1)⟩

noncomputable def skew (x : ℝ) : ℝ := x * window x

lemma second_integrable : Integrable integrand := by
  rw [← integrableOn_univ, ← Iic_union_Ioi (a := 0)]
  exact integrableOn_left.union integrableOn_half

/-- The first moment exists absolutely and vanishes by energy reflection. -/
theorem skew_zero : Integrable skew ∧ (∫ x : ℝ, skew x) = 0 := by
  constructor
  · have hm : AEStronglyMeasurable skew volume :=
      continuous_id.aestronglyMeasurable.mul window_unit.1.aestronglyMeasurable
    refine (window_unit.1.add second_integrable).mono' hm (Eventually.of_forall fun x => ?_)
    have hn : 0 ≤ window x := by unfold window; positivity
    have h : |x| ≤ 1 + x ^ 2 := by nlinarith [sq_nonneg (|x| - 1), sq_abs x]
    change ‖x * window x‖ ≤ window x + integrand x
    rw [Real.norm_eq_abs, abs_mul, abs_of_nonneg hn]
    calc
      |x| * window x ≤ (1 + x ^ 2) * window x := mul_le_mul_of_nonneg_right h hn
      _ = window x + integrand x := by unfold window integrand; ring
  · have h := integral_neg_eq_self skew volume
    have hs (x : ℝ) : skew (-x) = -skew x := by
      simp only [skew, window, fermi_neg, neg_mul]
    simp_rw [hs, integral_neg] at h
    linarith

/-- A bounded elastic transport distribution. Only continuity at the
chemical potential is needed, so a fixed finite bandwidth is admissible. -/
structure ElasticChannel where
  σ : ℝ → ℝ
  μ : ℝ
  M : ℝ
  measurable : Measurable σ
  bounded : ∀ E, ‖σ E‖ ≤ M
  nonnegative : ∀ E, 0 ≤ σ E
  regular : ContinuousAt σ μ
  conducting : 0 < σ μ

noncomputable def weighted (C : ElasticChannel) (kB T : ℝ) (g : ℝ → ℝ) (x : ℝ) : ℝ :=
  C.σ (C.μ + kB * T * x) * g x

noncomputable def moment (C : ElasticChannel) (kB T : ℝ) (g : ℝ → ℝ) : ℝ :=
  ∫ x : ℝ, weighted C kB T g x

lemma weighted_integrable (C : ElasticChannel) (kB T : ℝ) (g : ℝ → ℝ) (hg : Integrable g) :
    Integrable (weighted C kB T g) := by
  have h : Continuous (fun x : ℝ => C.μ + kB * T * x) :=
    continuous_const.add (continuous_const.mul continuous_id)
  have hm : AEStronglyMeasurable (weighted C kB T g) volume :=
    (C.measurable.comp h.measurable).aestronglyMeasurable.mul hg.aestronglyMeasurable
  refine (hg.norm.const_mul C.M).mono' hm (Eventually.of_forall fun x => ?_)
  unfold weighted
  rw [norm_mul]
  exact mul_le_mul_of_nonneg_right (C.bounded _) (norm_nonneg _)

/-- Integrate the shell flux with charge e and with excitation energy
k_B T x. In both integrals the same profile weights the driving force. -/
noncomputable def chargeFlow (C : ElasticChannel) (kB T e E G : ℝ) : ℝ :=
  ∫ x : ℝ, e * weighted C kB T window x * (e * E - kB * x * G)

noncomputable def heatFlow (C : ElasticChannel) (kB T e E G : ℝ) : ℝ :=
  ∫ x : ℝ, kB * T * x * weighted C kB T window x * (e * E - kB * x * G)

/-- Recover both Onsager rows by integration, including the reciprocal
cross coefficients. No symmetry of the transport profile is needed. -/
theorem elastic_currents (C : ElasticChannel) (kB T e E G : ℝ) (hT : T ≠ 0) :
    let m := moment C kB T
    chargeFlow C kB T e E G = KelvinRelation.electricCurrent
      (e ^ 2 * m window * T) (e * kB * m skew * T ^ 2) T E G ∧
    heatFlow C kB T e E G = KelvinRelation.heatCurrent
      (e * kB * m skew * T ^ 2) (kB ^ 2 * m integrand * T ^ 3) T E G := by
  have h₀ := weighted_integrable C kB T window window_unit.1
  have h₁ := weighted_integrable C kB T skew skew_zero.1
  have h₂ := weighted_integrable C kB T integrand second_integrable
  have hj : (fun x => e * weighted C kB T window x * (e * E - kB * x * G)) =
      fun x => (e ^ 2 * E) * weighted C kB T window x -
        (e * kB * G) * weighted C kB T skew x := by
    funext x
    unfold weighted skew
    ring
  have hq : (fun x => kB * T * x * weighted C kB T window x * (e * E - kB * x * G)) =
      fun x => (e * kB * T * E) * weighted C kB T skew x -
        (kB ^ 2 * T * G) * weighted C kB T integrand x := by
    funext x
    unfold weighted skew window integrand
    ring
  constructor
  · unfold chargeFlow KelvinRelation.electricCurrent moment
    rw [hj, integral_sub (h₀.const_mul _) (h₁.const_mul _),
      integral_const_mul, integral_const_mul]
    field_simp [hT]
    ring
  · unfold heatFlow KelvinRelation.heatCurrent moment
    rw [hq, integral_sub (h₁.const_mul _) (h₂.const_mul _),
      integral_const_mul, integral_const_mul]
    field_simp [hT]
    ring

/-- The chemical potential is a conducting continuity point and the three
kernels are absolutely integrable. These conditions imply the three limits. -/
theorem moment_limit (C : ElasticChannel) (kB : ℝ) (g : ℝ → ℝ) (hg : Integrable g) :
    Tendsto (fun T => moment C kB T g) (𝓝[>] 0) (𝓝 (C.σ C.μ * ∫ x : ℝ, g x)) :=
  JohnsonNyquist.profile_limit g C.σ C.μ kB C.M hg C.measurable C.regular C.bounded

/-- The open-circuit field for a unit temperature gradient. -/
noncomputable def compensating (C : ElasticChannel) (kB e T : ℝ) : ℝ :=
  kB * moment C kB T skew / (e * moment C kB T window)

/-- Wiedemann–Franz for a bounded elastic electronic channel. The numerator
uses zero electric current and the denominator uses the isothermal current
at unit field. No moment limit or vanishing thermopower is assumed. -/
theorem elastic_lorenz_limit (C : ElasticChannel) (kB e : ℝ) (he : e ≠ 0) :
    (∀ᶠ T in 𝓝[>] (0 : ℝ), chargeFlow C kB T e (compensating C kB e T) 1 = 0) ∧
    Tendsto (fun T => -heatFlow C kB T e (compensating C kB e T) 1 /
      (chargeFlow C kB T e 1 0 * T)) (𝓝[>] 0)
      (𝓝 (π ^ 2 / 3 * (kB / e) ^ 2)) := by
  have h₀ := moment_limit C kB window window_unit.1
  have h₁ := moment_limit C kB skew skew_zero.1
  have h₂ := moment_limit C kB integrand second_integrable
  rw [window_unit.2, mul_one] at h₀
  rw [skew_zero.2, mul_zero] at h₁
  have hpos : ∀ᶠ T in 𝓝[>] (0 : ℝ), 0 < moment C kB T window :=
    h₀.eventually (Ioi_mem_nhds C.conducting)
  have hz : ∀ᶠ T in 𝓝[>] (0 : ℝ), chargeFlow C kB T e (compensating C kB e T) 1 = 0 := by
    filter_upwards [self_mem_nhdsWithin, hpos] with T hT hm
    have ht : 0 < T := Set.mem_Ioi.mp hT
    rw [(elastic_currents C kB T e _ _ ht.ne').1]
    unfold KelvinRelation.electricCurrent compensating
    field_simp [he, ht.ne', hm.ne']
    ring
  refine ⟨hz, ?_⟩
  have hlim := degenerate_limit kB e (C.σ C.μ)
    (fun T => moment C kB T window) (fun T => moment C kB T skew)
    (fun T => moment C kB T integrand) he C.conducting h₀ h₁ h₂
  refine hlim.congr' ?_
  filter_upwards [self_mem_nhdsWithin, hpos, hz] with T hT hm hj
  have ht : 0 < T := Set.mem_Ioi.mp hT
  have hflux := elastic_currents C kB T e (compensating C kB e T) 1 ht.ne'
  have hσ : chargeFlow C kB T e 1 0 = e ^ 2 * moment C kB T window := by
    rw [(elastic_currents C kB T e 1 0 ht.ne').1, KelvinRelation.electricCurrent_isothermal]
    field_simp [ht.ne']
  rw [hflux.1] at hj
  rw [hflux.2, hσ]
  exact (open_circuit kB e T _ _ _ _ he ht hm hj).symm

/-- A sharp threshold precisely at μ has moments on x > 0. The odd
moment survives and subtracts strictly from the full-channel Lorenz ratio.
The discontinuity violates the regularity hypothesis of elastic_lorenz_limit. -/
theorem threshold_control (kB e : ℝ) (hk : 0 < kB) (he : e ≠ 0) :
    lorenz kB e (∫ x in Ioi (0 : ℝ), window x) (∫ x in Ioi (0 : ℝ), skew x)
      (∫ x in Ioi (0 : ℝ), integrand x) < π ^ 2 / 3 * (kB / e) ^ 2 := by
  have h₀ : (∫ x in Ioi (0 : ℝ), window x) = 1 / 2 := by
    have h := window_unit.2
    rw [← setIntegral_univ, ← Iic_union_Ioi (a := 0),
      setIntegral_union (Iic_disjoint_Ioi le_rfl) measurableSet_Ioi
        window_unit.1.integrableOn window_unit.1.integrableOn] at h
    have hleft : (∫ x in Iic (0 : ℝ), window x) = ∫ x in Ioi (0 : ℝ), window x := by
      have hswap : (∫ x in Iic (0 : ℝ), window x) = ∫ x in Iic (0 : ℝ), window (-x) := by
        exact setIntegral_congr_fun measurableSet_Iic (fun x _ => (fermi_neg x).symm)
      rw [hswap, integral_comp_neg_Iic, neg_zero]
    rw [hleft] at h
    linarith
  have hpos (x : ℝ) (hx : x ∈ Ioi (0 : ℝ)) : 0 < skew x := by
    have hx' : 0 < x := Set.mem_Ioi.mp hx
    unfold skew window
    positivity
  have h₁ : 0 < ∫ x in Ioi (0 : ℝ), skew x := by
    have hn : 0 ≤ᵐ[volume.restrict (Ioi (0 : ℝ))] skew :=
      (ae_restrict_mem measurableSet_Ioi).mono (fun x hx => (hpos x hx).le)
    have hs : Ioi (0 : ℝ) ⊆ Function.support skew := fun x hx => (hpos x hx).ne'
    rw [setIntegral_pos_iff_support_of_nonneg_ae hn skew_zero.1.integrableOn,
      Set.inter_eq_self_of_subset_right hs]
    exact isOpen_Ioi.measure_pos _ nonempty_Ioi
  rw [h₀, integral_half, lorenz, mul_comm (π ^ 2 / 3)]
  apply mul_lt_mul_of_pos_left _ (sq_pos_of_ne_zero (div_ne_zero hk.ne' he))
  have hsq := sq_pos_of_pos (div_pos h₁ (by norm_num : (0 : ℝ) < 1 / 2))
  linarith only [hsq]

end PhysJS.Sommerfeld
