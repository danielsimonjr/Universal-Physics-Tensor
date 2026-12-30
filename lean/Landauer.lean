/-
Copyright (c) 2026 Daniel Simon Jr.
Released under MIT license as described in the file LICENSE.
-/

import Mathlib.Algebra.Order.BigOperators.Group.Finset
import Mathlib.Analysis.Calculus.Deriv.MeanValue
import Mathlib.Analysis.SpecialFunctions.Integrals.Basic
import Mathlib.Analysis.SpecialFunctions.Log.Deriv
import Mathlib.Analysis.SpecialFunctions.Trigonometric.DerivHyp
import Physlib.StatisticalMechanics.CanonicalEnsemble.TwoState

/-!
`be-16`. Bridge. The encoded Landauer scale.

`PhysJS.Landauer.erasure_eq` is the equal-level two-state case.

The encoded scalar is

```
E_min = k_B T log 2
```

Read here as the free-energy deficit `⟨E⟩ − F` of Physlib's equal-level
two-state ensemble. `equal_levels` is the entropy step,
`thermodynamicEntropy = k_B log 2`. For `T > 0` the closed forms of
`meanEnergy` and `helmholtzFreeEnergy` give `⟨E⟩ − F = T S`, so the
deficit is `k_B T log 2`. The common level cancels. At `T > 0`, levels
`E` and `E + δ` are not that deficit. At `T = 0`, `β = 0`, so the
Helmholtz closed form does not separate the levels. The inequality
`E ≥ T ΔS` for an arbitrary erasure protocol needs Clausius and is not
this entry. The Bérut confrontation is not this entry.
-/

namespace PhysJS.Landauer

open CanonicalEnsemble Temperature Constants Real

/-- `log(cosh x) − x sinh(x) / cosh(x)`. This is zero only at `x = 0`. -/
noncomputable def entropyGap (x : ℝ) : ℝ :=
  log (cosh x) - x * sinh x / cosh x

lemma entropyGap_zero : entropyGap 0 = 0 := by
  simp [entropyGap, cosh_zero, sinh_zero, log_one]

lemma entropyGap_even (x : ℝ) : entropyGap (-x) = entropyGap x := by
  simp [entropyGap, cosh_neg, sinh_neg, neg_mul, mul_neg]

lemma hasDerivAt_entropyGap (x : ℝ) :
    HasDerivAt entropyGap (-x / cosh x ^ 2) x := by
  have hcosh : HasDerivAt cosh (sinh x) x := hasDerivAt_cosh x
  have hsinh : HasDerivAt sinh (cosh x) x := hasDerivAt_sinh x
  have hne : cosh x ≠ 0 := (cosh_pos x).ne'
  have hlog : HasDerivAt (fun y => log (cosh y)) (sinh x / cosh x) x := hcosh.log hne
  have hmul : HasDerivAt (fun y => y * sinh y) (1 * sinh x + x * cosh x) x :=
    (hasDerivAt_id' x).mul hsinh
  have hdiv : HasDerivAt (fun y => y * sinh y / cosh y)
      (((1 * sinh x + x * cosh x) * cosh x - x * sinh x * sinh x) / cosh x ^ 2) x :=
    hmul.div hcosh hne
  suffices HasDerivAt (fun y => log (cosh y) - y * sinh y / cosh y) (-x / cosh x ^ 2) x by
    unfold entropyGap
    exact this
  convert hlog.sub hdiv using 1
  have hsq : cosh x ^ 2 - sinh x ^ 2 = 1 := cosh_sq_sub_sinh_sq x
  field_simp [hne]
  linear_combination x * hsq

lemma entropyGap_continuous : Continuous entropyGap := by
  refine Continuous.sub (Continuous.log continuous_cosh ?_) ?_
  · intro x
    exact (cosh_pos x).ne'
  · refine Continuous.div (continuous_id.mul continuous_sinh) continuous_cosh ?_
    intro x
    exact (cosh_pos x).ne'

/-- For `x ≠ 0` the gap is strictly negative, so the closed form is not `log 2`. -/
lemma entropyGap_lt_zero {x : ℝ} (hx : x ≠ 0) : entropyGap x < 0 := by
  have hanti : StrictAntiOn entropyGap (Set.Ici 0) := by
    refine strictAntiOn_of_deriv_neg (convex_Ici 0) entropyGap_continuous.continuousOn ?_
    intro y hy
    rw [interior_Ici, Set.mem_Ioi] at hy
    rw [(hasDerivAt_entropyGap y).deriv]
    exact div_neg_of_neg_of_pos (neg_lt_zero.mpr hy) (sq_pos_of_pos (cosh_pos y))
  have habs : entropyGap x = entropyGap |x| := by
    rcases le_total x 0 with hle | hle
    · rw [abs_of_nonpos hle, entropyGap_even]
    · rw [abs_of_nonneg hle]
  have hpos : 0 < |x| := abs_pos.mpr hx
  have hlt : entropyGap |x| < entropyGap 0 :=
    hanti (Set.mem_Ici.mpr (le_refl (0 : ℝ))) (Set.mem_Ici.mpr (abs_nonneg x)) hpos
  simpa [entropyGap_zero, habs] using hlt

/-- Equal levels give thermodynamic entropy `k_B log 2`.

The entropy step of `be-16`. Not `E ≥ T ΔS`, and not the Bérut confrontation. -/
theorem equal_levels (E : ℝ) (T : Temperature) :
    (twoState E E).thermodynamicEntropy T = kB * log 2 := by
  rw [twoState_entropy_eq]
  simp [cosh_zero, tanh_zero, mul_one, mul_zero, sub_zero]

/-- Encoded scale, read as `⟨E⟩ − F` of the equal-level two-state ensemble. -/
noncomputable def erasureEnergy (E : ℝ) (T : Temperature) : ℝ :=
  (twoState E E).meanEnergy T - (twoState E E).helmholtzFreeEnergy T

lemma temp_ne_of_pos {T : Temperature} (hT : 0 < T.val) : T ≠ 0 := by
  intro hEq
  have hval : T.val ≠ 0 := hT.ne'
  rw [hEq] at hval
  exact hval rfl

/-- For any two levels and `T > 0`, `⟨E⟩ − F = T S`. -/
lemma deficit_eq_temp_mul_entropy (E₀ E₁ : ℝ) (T : Temperature) (hT : 0 < T.val) :
    (twoState E₀ E₁).meanEnergy T - (twoState E₀ E₁).helmholtzFreeEnergy T =
      (T.val : ℝ) * (twoState E₀ E₁).thermodynamicEntropy T := by
  have hTne : T ≠ 0 := temp_ne_of_pos hT
  have hβ : (β T : ℝ) ≠ 0 := (beta_pos T hT).ne'
  have hT0 : (T.val : ℝ) ≠ 0 := by exact_mod_cast hT.ne'
  have hinv : (T.val : ℝ) * kB = 1 / (β T : ℝ) := by
    have hkβ : (kB : ℝ) * (β T : ℝ) = 1 / (T.val : ℝ) := kB_mul_beta T hT
    field_simp [hβ, hT0, kB_ne_zero] at hkβ ⊢
    linarith
  rw [twoState_meanEnergy_eq, twoState_helmholtzFreeEnergy_eq_T_neq_zero E₀ E₁ T hTne,
    twoState_entropy_eq]
  set x : ℝ := (β T : ℝ) * (E₁ - E₀) / 2
  have hhalf : (E₁ - E₀) / 2 = x / (β T : ℝ) := by
    unfold x
    field_simp [hβ]
  rw [hhalf]
  have hassoc : (T.val : ℝ) * (kB * (log (2 * cosh x) - x * tanh x)) =
      ((T.val : ℝ) * kB) * (log (2 * cosh x) - x * tanh x) := by
    ring
  rw [hassoc, hinv]
  field_simp [hβ]
  ring

/-- The equal-level deficit is the encoded scale `k_B T log 2`.

Not `E ≥ T ΔS` for an arbitrary
protocol, and not the Bérut confrontation. -/
theorem erasure_eq (E : ℝ) (T : Temperature) (hT : 0 < T.val) :
    erasureEnergy E T = kB * (T.val : ℝ) * log 2 := by
  unfold erasureEnergy
  rw [deficit_eq_temp_mul_entropy E E T hT, equal_levels]
  ring

/-- At `T ≠ 0`, unequal levels are not `k_B log 2`. At `T = 0` this fails,
because `β 0 = 0`. -/
theorem wrong_dictionary_unequal (E δ : ℝ) (T : Temperature) (hT : T ≠ 0) (hδ : δ ≠ 0) :
    (twoState E (E + δ)).thermodynamicEntropy T ≠ kB * log 2 := by
  rw [twoState_entropy_eq]
  set x : ℝ := (β T : ℝ) * δ / 2
  have hTval : T.val ≠ 0 := fun h => hT (Temperature.ext h)
  have hβ : (β T : ℝ) ≠ 0 := (beta_pos T (pos_iff_ne_zero.mpr hTval)).ne'
  have hx : x ≠ 0 := by
    intro hzero
    apply hδ
    have hmul : (β T : ℝ) * δ = 0 := by
      have htwice := congrArg (fun t : ℝ => t * 2) hzero
      simpa [x, div_mul_cancel₀ _ (two_ne_zero : (2 : ℝ) ≠ 0)] using htwice
    exact (mul_eq_zero.mp hmul).resolve_left hβ
  have harg : (β T : ℝ) * ((E + δ) - E) / 2 = x := by
    simp [x]
  rw [harg]
  intro heq
  have hinner : log (2 * cosh x) - x * tanh x = log 2 :=
    mul_left_cancel₀ kB_ne_zero heq
  have hsplit : log (2 * cosh x) - x * tanh x = log 2 + entropyGap x := by
    rw [log_mul (by norm_num : (2 : ℝ) ≠ 0) (cosh_pos x).ne', tanh_eq_sinh_div_cosh, entropyGap]
    ring
  have hgap : entropyGap x = 0 := by
    rw [hsplit] at hinner
    linarith
  exact (entropyGap_lt_zero hx).ne hgap

/-- At `T > 0`, unequal levels are not `k_B T log 2`. At `T = 0` the
Helmholtz closed form divides by `β = 0`. -/
theorem wrong_dictionary_deficit (E δ : ℝ) (T : Temperature) (hT : 0 < T.val) (hδ : δ ≠ 0) :
    (twoState E (E + δ)).meanEnergy T - (twoState E (E + δ)).helmholtzFreeEnergy T ≠
      kB * (T.val : ℝ) * log 2 := by
  intro hEq
  have hdef := deficit_eq_temp_mul_entropy E (E + δ) T hT
  have hT0 : (T.val : ℝ) ≠ 0 := by exact_mod_cast hT.ne'
  have hTne : T ≠ 0 := temp_ne_of_pos hT
  have hS : (twoState E (E + δ)).thermodynamicEntropy T = kB * log 2 := by
    apply mul_left_cancel₀ hT0
    have hscaled : (T.val : ℝ) * (twoState E (E + δ)).thermodynamicEntropy T =
        kB * (T.val : ℝ) * log 2 := by
      rw [← hdef]
      exact hEq
    simpa [mul_assoc, mul_left_comm, mul_comm] using hscaled
  exact wrong_dictionary_unequal E δ T hTne hδ hS

/-- PE-1, conditional on matching the quasi-static isothermal one-bit bound
to one photon energy. SI scalars, ordinary frequency in Hz. This equality of
energies is an extra hypothesis. No emission process is inferred. -/
theorem photon_frequency (k h T ν E_min E_ph : ℝ)
    (hk : 0 < k) (hh : 0 < h) (hT : 0 ≤ T)
    (bound : E_min = k * T * Real.log 2) (planck : E_ph = h * ν)
    (identify : E_min = E_ph) :
    ν = k * T * Real.log 2 / h ∧ 0 ≤ ν := by
  have hν : ν = k * T * Real.log 2 / h := by
    rw [eq_div_iff hh.ne', mul_comm ν, ← planck, ← identify, bound]
  refine ⟨hν, ?_⟩
  rw [hν]
  exact div_nonneg (mul_nonneg (mul_nonneg hk.le hT)
    (Real.log_pos (by norm_num : (1 : ℝ) < 2)).le) hh.le

/-- Positive temperatures admit a positive solution of both scalar laws
with equal energies. This witnesses compatibility of equations only. -/
theorem photon_frequency_witness (k h T : ℝ) (hk : 0 < k) (hh : 0 < h) (hT : 0 < T) :
    ∃ ν : ℝ, 0 < ν ∧ k * T * Real.log 2 = h * ν := by
  refine ⟨k * T * Real.log 2 / h, div_pos (mul_pos (mul_pos hk hT)
    (Real.log_pos (by norm_num : (1 : ℝ) < 2))) hh, ?_⟩
  rw [mul_comm h, div_mul_cancel₀ _ hh.ne']

/-- Control with the same positive parameters. A photon one hertz higher
obeys Planck's law but misses the bound, so the two laws alone cannot
force either the identification or the frequency conclusion. -/
theorem wrong_photon_identification (k h T : ℝ) (hk : 0 < k) (hh : 0 < h) (hT : 0 < T) :
    ∃ ν : ℝ, 0 < ν ∧ k * T * Real.log 2 ≠ h * ν ∧ ν ≠ k * T * Real.log 2 / h := by
  obtain ⟨ν, hν, heq⟩ := photon_frequency_witness k h T hk hh hT
  have hmiss : k * T * Real.log 2 ≠ h * (ν + 1) := by
    rw [heq, mul_add, mul_one]
    linarith
  refine ⟨ν + 1, add_pos hν one_pos, hmiss, ?_⟩
  intro hfreq
  apply hmiss
  rw [hfreq, mul_comm h, div_mul_cancel₀ _ hh.ne']

/-! ## PE-1 and photon counts

Heat is positive into the bath. The compression model uses a classical
one-particle gas at fixed temperature. V is the final half-volume.
For the radiation models n counts outgoing quanta in a specified mode,
with no incident quanta or zero-point term. The count examples distinguish
energy constraints. They do not construct a radiative reset device.
-/

/-- Work **on** the gas, with limits reversed to absorb the pressure-work sign.
At fixed temperature the mean internal-energy change of the ideal gas is zero. -/
noncomputable def compressionHeat (k T V : ℝ) : ℝ :=
  ∫ v in V..(2 * V), k * T / v

/-- The two-box reset energy follows by integrating the equation of state.
No frequency or quantum of action occurs in this calculation. -/
theorem compression_heat (k T V : ℝ) (hV : 0 < V) :
    compressionHeat k T V = k * T * Real.log 2 := by
  have hratio : 2 * V / V = 2 := (div_eq_iff hV.ne').mpr rfl
  rw [compressionHeat, intervalIntegral.integral_congr fun v _ =>
      div_eq_mul_one_div (k * T) v, intervalIntegral.integral_const_mul,
    integral_one_div_of_pos hV (mul_pos two_pos hV), hratio]

/-- Outgoing excitation energy at one ordinary frequency, in joules. -/
noncomputable def photonHeat (h ν : ℝ) (n : ℕ) : ℝ :=
  (n : ℝ) * (h * ν)

/-- If contact heat already accounts for the full mean, adding emission
in an otherwise empty mode is consistent exactly for zero count on the
support. p denotes nonnegative weights. The equivalence in fact holds
without normalizing them. -/
theorem contact_excludes_emission {ι : Type*} (s : Finset ι) (p : ι → ℝ) (n : ι → ℕ)
    (k T V h ν : ℝ) (hV : 0 < V) (hh : 0 < h) (hν : 0 < ν)
    (hp : ∀ i ∈ s, 0 ≤ p i) :
    compressionHeat k T V + (∑ i ∈ s, p i * photonHeat h ν (n i)) =
      k * T * Real.log 2 ↔ ∀ i ∈ s, 0 < p i → n i = 0 := by
  have hpos : 0 < h * ν := mul_pos hh hν
  have hnonneg : ∀ i ∈ s, 0 ≤ p i * photonHeat h ν (n i) := by
    intro i hi
    exact mul_nonneg (hp i hi) (mul_nonneg (Nat.cast_nonneg _) hpos.le)
  rw [compression_heat k T V hV]
  constructor
  · intro htotal i hi hpi
    have hsum : (∑ j ∈ s, p j * photonHeat h ν (n j)) = 0 :=
      add_left_cancel (htotal.trans (add_zero _).symm)
    have hz := (Finset.sum_eq_zero_iff_of_nonneg hnonneg).mp hsum
    have hzero : photonHeat h ν (n i) = 0 := (mul_eq_zero.mp (hz i hi)).resolve_left hpi.ne'
    unfold photonHeat at hzero
    have hn : (n i : ℝ) = 0 := (mul_eq_zero.mp hzero).resolve_right hpos.ne'
    exact_mod_cast hn
  · intro hz
    suffices (∑ i ∈ s, p i * photonHeat h ν (n i)) = 0 by rw [this, add_zero]
    apply Finset.sum_eq_zero
    intro i hi
    rcases (hp i hi).eq_or_lt with hpi | hpi
    · rw [← hpi, zero_mul]
    · simp [hz i hi hpi, photonHeat]

/-- The stronger event-level condition needed for one photon at a
preselected matched frequency. The entire energy is in this mode. -/
theorem single_mode_count (h ν Q : ℝ) (n : ℕ) (hh : 0 < h) (hν : 0 < ν)
    (matchEnergy : h * ν = Q) : photonHeat h ν n = Q ↔ n = 1 := by
  rw [← matchEnergy, photonHeat]
  constructor
  · intro hn
    have heq : (n : ℝ) = 1 := mul_right_cancel₀ (mul_pos hh hν).ne'
      (hn.trans (one_mul _).symm)
    exact_mod_cast heq
  · intro hn
    simp [hn]

/-- At every positive temperature a single photon, a pair at half the
frequency and a 50:50 vacuum/pair mixture at the original frequency have
the same mean energy. The first two even have the same energy per event.
Neither branch of the mixture has the mean energy. -/
theorem photon_count_counterexample (k h T : ℝ) (hk : 0 < k) (hh : 0 < h) (hT : 0 < T) :
    ∃ ν : ℝ, 0 < ν ∧ 0 < ν / 2 ∧
      photonHeat h ν 1 = k * T * Real.log 2 ∧
      photonHeat h (ν / 2) 2 = k * T * Real.log 2 ∧
      (photonHeat h ν 0 + photonHeat h ν 2) / 2 = k * T * Real.log 2 ∧
      photonHeat h ν 0 ≠ k * T * Real.log 2 ∧ photonHeat h ν 2 ≠ k * T * Real.log 2 := by
  obtain ⟨ν, hν, heq⟩ := photon_frequency_witness k h T hk hh hT
  have hcount := fun n : ℕ => single_mode_count h ν _ n hh hν heq.symm
  refine ⟨ν, hν, div_pos hν two_pos, (hcount 1).mpr rfl, ?_, ?_, ?_, ?_⟩
  · rw [heq]
    norm_num [photonHeat]
    ring
  · rw [heq]
    norm_num [photonHeat]
  · exact fun ha => (by decide : (0 : ℕ) ≠ 1) ((hcount 0).mp ha)
  · exact fun hb => (by decide : (2 : ℕ) ≠ 1) ((hcount 2).mp hb)

/-- A count diagnostic that does characterize single emission. For a
finite distribution, the mean squared departure from one vanishes
exactly when every positive-probability outcome has count one. -/
theorem count_second_moment {ι : Type*} (s : Finset ι) (p : ι → ℝ) (n : ι → ℕ)
    (hp : ∀ i ∈ s, 0 ≤ p i) :
    (∑ i ∈ s, p i * ((n i : ℝ) - 1) ^ 2) = 0 ↔ ∀ i ∈ s, 0 < p i → n i = 1 := by
  have hnonneg : ∀ i ∈ s, 0 ≤ p i * ((n i : ℝ) - 1) ^ 2 :=
    fun i hi => mul_nonneg (hp i hi) (sq_nonneg _)
  rw [Finset.sum_eq_zero_iff_of_nonneg hnonneg]
  constructor
  · intro hz i hi hpi
    have hsq : ((n i : ℝ) - 1) ^ 2 = 0 := (mul_eq_zero.mp (hz i hi)).resolve_left hpi.ne'
    have hn : (n i : ℝ) = 1 := sub_eq_zero.mp (sq_eq_zero_iff.mp hsq)
    exact_mod_cast hn
  · intro hz i hi
    rcases (hp i hi).eq_or_lt with hpi | hpi
    · rw [← hpi, zero_mul]
    · simp [hz i hi hpi]

end PhysJS.Landauer

-- Emitted example checked by the Lean build.
-- PE-1 v1, conditional scalar identity only. No emission claim.
-- SI: k in J/K, h in J s, T in K, ν in Hz. Both energies in J.
-- E_min is the isothermal quasi-static one-bit bound.
example (k h T ν E_min E_ph : ℝ)
    (hk : 0 < k) (hh : 0 < h) (hT : 0 ≤ T)
    (bound : E_min = k * T * Real.log 2) (planck : E_ph = h * ν)
    (identify : E_min = E_ph) :
    ν = k * T * Real.log 2 / h ∧ 0 ≤ ν := by
  exact PhysJS.Landauer.photon_frequency k h T ν E_min E_ph hk hh hT bound planck identify
