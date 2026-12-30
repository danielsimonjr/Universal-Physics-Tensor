/-
Copyright (c) 2026 Daniel Simon Jr.
Released under MIT license as described in the file LICENSE.
-/

import lean.Dimensional
import lean.Einstein
import Mathlib.Algebra.BigOperators.Ring.Finset
import Mathlib.Tactic.FieldSimp
import Mathlib.Algebra.BigOperators.Fin
import Mathlib.Tactic.Linarith
import Mathlib.Tactic.NormNum
import Mathlib.Tactic.Ring

/-!
`be-17`. Derivation step. The torsion–spin inversion, not the field equation.

`be-17.torsionMonomial`. Derivation step. `torsion_monomial`.
`be-17.coefficientNotFixed`. Derivation step. `coefficient_not_fixed`.
`be-17.unitCoefficient`. Derivation step. `inversion_of_unit_coefficient`.

`κ` is `PhysJS.Einstein.kappa`, `8πG/c⁴`. If every component satisfies
`T = κ S` and `κ ≠ 0`, the squared contractions obey

```
S·S = T·T / κ² = (c⁴ / (8πG))² T·T
```

`κ²` in the numerator is that inversion run backwards. It agrees with the
true quotient only when `κ⁴ = 1`, so the control assumes `κ⁴ ≠ 1`, and it
needs a nonzero contraction. The Einstein–Cartan field equation and any
Newtonian limit are not this statement.

`torsion_monomial` is the Buckingham step for positive magnitudes.
`[κ]` and `[S]` are independent base dimensions, and `[T] = [κ][S]`.
Every positive pair is a unit change of `(1, 1)` under that assignment.
The hypothesis is dimensional homogeneity for those dimensions. The
conclusion is `T = C κ S` with `C = f(1, 1)`. The catalog value
`C = 1` is not derived. `coefficient_not_fixed` is that gap.
`inversion_of_unit_coefficient` applies `inversion` only after assuming
`C = 1`. The Einstein trace remains a hypothesis of
`PhysJS.Einstein.trace_eq`; this file does not discharge it.
-/

namespace PhysJS.EinsteinCartan

open Finset Real Einstein

/-- Squared contraction `v·v = ∑ vᵢ²`, summed over the components. -/
def dot {ι : Type*} [Fintype ι] (v : ι → ℝ) : ℝ :=
  ∑ i, v i ^ 2

/-- Componentwise scaling `T = κ S` inverts on the squared contraction. -/
lemma scale {ι : Type*} [Fintype ι] (κ : ℝ) (T S : ι → ℝ) (hκ : κ ≠ 0)
    (h : ∀ i, T i = κ * S i) :
    dot S = dot T / κ ^ 2 := by
  have hT : dot T = κ ^ 2 * dot S := by
    unfold dot
    simp_rw [h, mul_pow]
    rw [← Finset.mul_sum]
  rw [hT]
  field_simp [hκ]

/-- `S·S = T·T / κ²` for `κ = 8πG/c⁴ ≠ 0`.

Covers the derivation step of `be-17`. Not the Einstein–Cartan field
equation, and not a Newtonian limit. -/
theorem inversion {ι : Type*} [Fintype ι] (G c : ℝ) (T S : ι → ℝ)
    (hκ : kappa G c ≠ 0) (h : ∀ i, T i = kappa G c * S i) :
    kappa G c = 8 * π * G / c ^ 4 ∧
      dot S = dot T / kappa G c ^ 2 ∧
      dot S = (c ^ 4 / (8 * π * G)) ^ 2 * dot T := by
  refine ⟨rfl, scale (kappa G c) T S hκ h, ?_⟩
  have hnum : (8 : ℝ) * π * G ≠ 0 := by
    intro h0
    apply hκ
    simp [kappa, h0]
  have hc : c ≠ 0 := by
    intro hc0
    apply hκ
    simp [kappa, hc0]
  have hinv : (kappa G c)⁻¹ = c ^ 4 / (8 * π * G) := by
    unfold kappa
    field_simp [hnum, hc]
  rw [scale (kappa G c) T S hκ h, div_eq_mul_inv, ← inv_pow, hinv, mul_comm]

/-- `[κ]` is the first base dimension. -/
def kappaDim : Dimensional.Dim 2
  | 0 => 1
  | 1 => 0

/-- `[S]` is the second base dimension, independent of `[κ]`. -/
def spinDim : Dimensional.Dim 2
  | 0 => 0
  | 1 => 1

/-- `[T] = [κ][S]`. -/
def torsionDim : Dimensional.Dim 2
  | 0 => 1
  | 1 => 1

/-- The two inputs, in the order `(κ, S)`. -/
def torsionInputs : Fin 2 → Dimensional.Dim 2
  | 0 => kappaDim
  | 1 => spinDim

/-- The monomial exponents forced by `[T] = [κ][S]`. -/
def torsionExponent : Fin 2 → ℚ
  | 0 => 1
  | 1 => 1

lemma torsion_dimension_eq :
    ∀ i, torsionDim i = ∑ j : Fin 2, torsionExponent j * torsionInputs j i := by
  intro i
  fin_cases i <;>
    simp [torsionDim, torsionExponent, torsionInputs, kappaDim, spinDim, Fin.sum_univ_two]

/-- Every positive `(κ, S)` is a unit change of `(1, 1)`, because the two
base dimensions are independent. -/
lemma torsion_reach (x : Fin 2 → ℝ) (hx : ∀ j, 0 < x j) :
    ∃ lam : Fin 2 → ℝ, (∀ i, 0 < lam i) ∧
      ∀ j, Dimensional.factor lam (torsionInputs j) = x j := by
  refine ⟨x, hx, ?_⟩
  intro j
  fin_cases j
  · unfold Dimensional.factor
    rw [Fin.prod_univ_two]
    simp only [torsionInputs, kappaDim]
    rw [show ((1 : ℚ) : ℝ) = 1 by norm_num, show ((0 : ℚ) : ℝ) = 0 by norm_num,
      rpow_one, rpow_zero, mul_one]
    rfl
  · unfold Dimensional.factor
    rw [Fin.prod_univ_two]
    simp only [torsionInputs, spinDim]
    rw [show ((0 : ℚ) : ℝ) = 0 by norm_num, show ((1 : ℚ) : ℝ) = 1 by norm_num,
      rpow_zero, rpow_one, one_mul]
    rfl

/-- Hypothesis: a positive component is dimensionally homogeneous in `κ` and
`S` alone, with `[κ]` and `[S]` independent base dimensions and
`[T] = [κ][S]`. Then `T = C κ S` and `C = f(1, 1)`.

Reachability of every positive pair is `torsion_reach`. `C = 1` is not
derived. Not the Einstein–Cartan equation. -/
theorem torsion_monomial (f : (Fin 2 → ℝ) → ℝ)
    (hf : Dimensional.Homogeneous torsionInputs torsionDim f) {x : Fin 2 → ℝ}
    (hx : ∀ j, 0 < x j) :
    f x = f (fun _ => 1) * x 0 * x 1 := by
  have hform := Dimensional.monomial_form torsionInputs torsionDim torsionExponent
    torsion_dimension_eq torsion_reach hf hx
  rw [hform, Fin.prod_univ_two]
  simp only [torsionExponent]
  rw [show ((1 : ℚ) : ℝ) = 1 by norm_num, rpow_one, rpow_one]
  exact (mul_assoc (f fun _ => 1) (x 0) (x 1)).symm

/-- A dimensionless factor other than `1` is not the catalog coefficient. -/
theorem coefficient_not_fixed (C κ S : ℝ) (hC : C ≠ 1) (hprod : κ * S ≠ 0) :
    C * κ * S ≠ κ * S := by
  intro hEq
  have hsub : (C - 1) * (κ * S) = 0 := by
    calc
      (C - 1) * (κ * S) = C * (κ * S) - 1 * (κ * S) := by rw [sub_mul]
      _ = C * κ * S - κ * S := by rw [one_mul, mul_assoc]
      _ = 0 := sub_eq_zero.mpr hEq
  exact hC (sub_eq_zero.mp ((mul_eq_zero.mp hsub).resolve_right hprod))

/-- `inversion` applies once the dimensionless factor is assumed to be `1`.
That assumption is a hypothesis. It is not the output of `torsion_monomial`. -/
theorem inversion_of_unit_coefficient {ι : Type*} [Fintype ι] (G c C : ℝ) (T S : ι → ℝ)
    (hκ : kappa G c ≠ 0) (hC : C = 1) (h : ∀ i, T i = C * kappa G c * S i) :
    dot S = dot T / kappa G c ^ 2 := by
  have hunit : ∀ i, T i = kappa G c * S i := by
    intro i
    rw [h i, hC, one_mul]
  exact (inversion G c T S hκ hunit).2.1

/-- `κ²` in the numerator is the inversion run backwards. -/
theorem wrong_dictionary {ι : Type*} [Fintype ι] (κ : ℝ) (T S : ι → ℝ) (hκ : κ ≠ 0)
    (h : ∀ i, T i = κ * S i) (hT : dot T ≠ 0) (hκ4 : κ ^ 4 ≠ 1) :
    κ ^ 2 * dot T ≠ dot S := by
  intro hbad
  have htrue := scale κ T S hκ h
  have : κ ^ 2 * dot T = dot T / κ ^ 2 := by
    rw [← htrue]
    exact hbad
  field_simp [hκ, hT] at this
  exact hκ4 this

/-! ## Algebraic field equation with traces

Trautman, Einstein–Cartan Theory, equations (24)–(25), in four
dimensions. Indices are ordered upper, lower, lower. Take the trace
on the first and last slots. Use the spin current in the normalization
of the algebraic equation with coupling κ, with the last two indices
antisymmetric. The trace calculation itself needs no metric.
-/

/-- Components with one upper index and two lower indices. -/
abbrev Components := Fin 4 → Fin 4 → Fin 4 → ℝ

noncomputable def contracted (s : Components) (i : Fin 4) : ℝ :=
  ∑ a : Fin 4, s a i a

noncomputable def liftTrace (v : Fin 4 → ℝ) : Components :=
  fun a i j => (if a = i then v j else 0) - (if a = j then v i else 0)

noncomputable def spinSource (s : Components) : Components :=
  fun a i j => s a i j + liftTrace (contracted s) a i j / 2

/-- The dimension enters here, through 1 − 4. -/
lemma contracted_lift (v : Fin 4 → ℝ) (i : Fin 4) :
    contracted (liftTrace v) i = -3 * v i := by
  unfold contracted liftTrace
  rw [Finset.sum_sub_distrib]
  simp [Finset.sum_const, Finset.card_univ, Fintype.card_fin, nsmul_eq_mul]
  ring

/-- Solve the algebraic Cartan equation. The spin source in the scalar
inversion must include the trace correction unless the trace vanishes. -/
theorem solve_cartan (κ : ℝ) (Q s : Components)
    (field : ∀ a i j, Q a i j + liftTrace (contracted Q) a i j = κ * s a i j) :
    ∀ a i j, Q a i j = κ * spinSource s a i j := by
  have traceEq (i : Fin 4) : contracted Q i = -(κ * contracted s i) / 2 := by
    have h : (∑ a : Fin 4, (Q a i a + liftTrace (contracted Q) a i a)) =
        ∑ a : Fin 4, κ * s a i a := Finset.sum_congr rfl fun a _ => field a i a
    rw [Finset.sum_add_distrib, ← Finset.mul_sum] at h
    change contracted Q i + contracted (liftTrace (contracted Q)) i =
      κ * contracted s i at h
    rw [contracted_lift] at h
    linarith only [h]
  intro a i j
  have h := field a i j
  unfold spinSource
  unfold liftTrace at h ⊢
  rw [traceEq i, traceEq j] at h
  split_ifs at h ⊢ <;> linarith only [h]

/-- In an orthonormal Lorentz frame the weights can be products of
three metric signs. The contraction need not be positive. -/
theorem weighted_inversion {ι : Type*} [Fintype ι] (κ : ℝ) (Q s : Components)
    (field : ∀ a i j, Q a i j + liftTrace (contracted Q) a i j = κ * s a i j)
    (hκ : κ ≠ 0) (a i j : ι → Fin 4) (w : ι → ℝ) :
    (∑ x, w x * spinSource s (a x) (i x) (j x) ^ 2) =
      (∑ x, w x * Q (a x) (i x) (j x) ^ 2) / κ ^ 2 := by
  rw [eq_div_iff (pow_ne_zero 2 hκ), Finset.sum_mul]
  refine Finset.sum_congr rfl fun x _ => ?_
  rw [solve_cartan κ Q s field]
  ring

/-- A pure trace source at κ = 1 satisfies the full equation but violates
the naive proportionality. Both tensors are antisymmetric in the last pair. -/
theorem trace_control :
    ∃ Q s : Components,
      (∀ a i j, Q a i j + liftTrace (contracted Q) a i j = 1 * s a i j) ∧
      Q 0 0 1 = 1 ∧ spinSource s 0 0 1 = 1 ∧ s 0 0 1 = -2 := by
  let Q := liftTrace (fun _ => 1)
  let s := liftTrace (fun _ => -2)
  have h : ∀ a i j, Q a i j + liftTrace (contracted Q) a i j = 1 * s a i j := by
    intro a i j
    have htr (k : Fin 4) : contracted Q k = -3 := by
      unfold Q
      rw [contracted_lift, mul_one]
    change liftTrace (fun _ => 1) a i j + liftTrace (contracted Q) a i j =
      1 * liftTrace (fun _ => -2) a i j
    simp only [liftTrace, htr]
    split_ifs <;> norm_num
  have hq : Q 0 0 1 = 1 := by norm_num [Q, liftTrace]
  refine ⟨Q, s, h, hq, ?_, ?_⟩
  · have he := solve_cartan 1 Q s h 0 0 1
    rw [one_mul, hq] at he
    exact he.symm
  · norm_num [s, liftTrace]


/-! ## Local connection variation in a fixed orthonormal frame

Take the Levi-Civita connection as origin. The difference K has
lowered output, derivative and input slots, in that order. At fixed
metric the admissible variations are skew between output and input.
The input action is the connection-dependent bulk of the scalar
curvature after dropping the Levi-Civita divergence. The metric,
boundary term and localization assumptions are given in the source
review. No algebraic field equation is a premise of the variation.
-/

def metricSign (i : Fin 4) : ℝ := if i = 0 then 1 else -1

def metricSkew (K : Components) : Prop := ∀ a i b, K a i b = -K b i a

def torsion (K : Components) : Components :=
  fun a i j => metricSign a * (K a i j - K a j i)

noncomputable def connectionTrace (K : Components) (i : Fin 4) : ℝ :=
  ∑ a, metricSign a * K a a i

lemma trace_of_torsion (K : Components) (hk : metricSkew K) (i : Fin 4) :
    contracted (torsion K) i = -connectionTrace K i := by
  unfold contracted connectionTrace
  rw [← Finset.sum_neg_distrib]
  refine Finset.sum_congr rfl fun a _ => ?_
  have hzero : K a i a = 0 := by linarith only [hk a i a]
  simp [torsion, hzero]

abbrev Triple := Fin 4 × Fin 4 × Fin 4

def slot (K : Components) (z : Triple) : ℝ := K z.1 z.2.1 z.2.2

def cycleSlots (z : Triple) : Triple := (z.2.2, z.1, z.2.1)

def signs (z : Triple) : ℝ := metricSign z.1 * metricSign z.2.1 * metricSign z.2.2

noncomputable def tracePair (K L : Components) : ℝ :=
  ∑ i, metricSign i * connectionTrace K i * connectionTrace L i

noncomputable def cyclicPair (K L : Components) : ℝ :=
  ∑ z : Triple, signs z * slot K z * slot L (cycleSlots z)

/-- The K² part of the curvature scalar. The first minus sign uses metricity. -/
noncomputable def bulk (K : Components) : ℝ := -(tracePair K K + cyclicPair K K)

/-- The two KK terms of ηᵇᵇ Rᵃ_{b a b}, before simplifying by skew
symmetry. The slots of K are lowered output, derivative, input. -/
def curvatureProduct (K : Components) : ℝ :=
  (∑ c, metricSign c * (∑ a, metricSign a * K a a c) * (∑ b, metricSign b * K c b b)) -
    ∑ z : Triple, signs z * slot K z * slot K (cycleSlots z)

theorem curvature_bulk (K : Components) (hk : metricSkew K) :
    curvatureProduct K = bulk K := by
  have htr (c : Fin 4) : (∑ b, metricSign b * K c b b) = -connectionTrace K c := by
    unfold connectionTrace
    rw [← Finset.sum_neg_distrib]
    refine Finset.sum_congr rfl fun b _ => ?_
    rw [hk c b b, mul_neg]
  unfold curvatureProduct bulk tracePair cyclicPair
  simp only [htr, mul_neg, Finset.sum_neg_distrib]
  unfold connectionTrace
  ring

noncomputable def linearTerm (K V : Components) : ℝ :=
  -(tracePair K V + tracePair V K + cyclicPair K V + cyclicPair V K)

def shifted (K V : Components) (t : ℝ) : Components :=
  fun a i b => K a i b + t * V a i b

theorem shifted_skew (K V : Components) (hk : metricSkew K) (hv : metricSkew V)
    (t : ℝ) : metricSkew (shifted K V t) := by
  intro a i b
  unfold shifted
  rw [hk a i b, hv a i b]
  ring

/-- Exact first and second order terms, for any real perturbation size. -/
theorem bulk_expansion (K V : Components) (t : ℝ) :
    bulk (shifted K V t) = bulk K + t * linearTerm K V + t ^ 2 * bulk V := by
  have ht (i : Fin 4) : connectionTrace (shifted K V t) i =
      connectionTrace K i + t * connectionTrace V i := by
    unfold connectionTrace
    rw [Finset.mul_sum, ← Finset.sum_add_distrib]
    refine Finset.sum_congr rfl fun a _ => ?_
    unfold shifted
    ring
  have hp : tracePair (shifted K V t) (shifted K V t) = tracePair K K +
      t * (tracePair K V + tracePair V K) + t ^ 2 * tracePair V V := by
    unfold tracePair
    simp only [← Finset.sum_add_distrib, Finset.mul_sum]
    refine Finset.sum_congr rfl fun i _ => ?_
    rw [ht]
    ring
  have hc : cyclicPair (shifted K V t) (shifted K V t) = cyclicPair K K +
      t * (cyclicPair K V + cyclicPair V K) + t ^ 2 * cyclicPair V V := by
    unfold cyclicPair
    simp only [← Finset.sum_add_distrib, Finset.mul_sum]
    refine Finset.sum_congr rfl fun z _ => ?_
    unfold slot shifted
    ring
  unfold bulk linearTerm
  rw [hp, hc]
  ring

/-- Elementary slot before antisymmetrizing the connection variation. -/
def elementary (p d q : Fin 4) : Components :=
  fun a i b => if (a, i, b) = (p, d, q) then 1 else 0

def angular (p d q : Fin 4) : Components :=
  fun a i b => elementary p d q a i b - elementary q d p a i b

theorem angular_skew (p d q : Fin 4) : metricSkew (angular p d q) := by
  have h (a i b p' q' : Fin 4) : elementary p' d q' a i b = elementary q' d p' b i a := by
    simp [elementary, and_comm, and_assoc]
  intro a i b
  unfold angular
  rw [h a i b p q, h a i b q p, neg_sub]

lemma angular_term (K : Components) (p d q : Fin 4) :
    linearTerm K (angular p d q) =
      linearTerm K (elementary p d q) - linearTerm K (elementary q d p) := by
  have ht (i : Fin 4) : connectionTrace (angular p d q) i =
      connectionTrace (elementary p d q) i - connectionTrace (elementary q d p) i := by
    simp only [connectionTrace, angular, mul_sub, Finset.sum_sub_distrib]
  simp only [linearTerm, tracePair, cyclicPair, ht, slot, angular, mul_sub, sub_mul,
    Finset.sum_sub_distrib]
  ring

lemma elementary_term (K : Components) (p d q : Fin 4) :
    linearTerm K (elementary p d q) =
      -(2 * metricSign p * metricSign q * (if p = d then connectionTrace K q else 0) +
        metricSign p * metricSign d * metricSign q * (K d q p + K q p d)) := by
  have ht (i : Fin 4) : connectionTrace (elementary p d q) i =
      if i = q then (if p = d then metricSign p else 0) else 0 := by
    unfold connectionTrace
    rw [Finset.sum_eq_single_of_mem p (Finset.mem_univ _)]
    · by_cases h : p = d <;> by_cases hi : i = q <;> simp [elementary, h, hi]
    · intro a _ ha
      simp [elementary, ha]
  have hp : tracePair K (elementary p d q) = metricSign q * connectionTrace K q *
      (if p = d then metricSign p else 0) := by
    unfold tracePair
    rw [Finset.sum_eq_single_of_mem q (Finset.mem_univ _)]
    · simp [ht]
    · intro i _ hi
      simp [ht, hi]
  have hs : tracePair (elementary p d q) K = tracePair K (elementary p d q) := by
    unfold tracePair
    exact Finset.sum_congr rfl fun i _ => by ring
  have hc : cyclicPair (elementary p d q) K = signs (p,d,q) * K q p d := by
    unfold cyclicPair
    rw [Finset.sum_eq_single_of_mem (p,d,q) (Finset.mem_univ _)]
    · simp [slot, elementary, cycleSlots]
    · rintro ⟨a,i,b⟩ _ h
      simp only [slot, elementary, ite_eq_right h, mul_zero, zero_mul]
  have hc' : cyclicPair K (elementary p d q) = signs (d,q,p) * K d q p := by
    unfold cyclicPair
    rw [Finset.sum_eq_single_of_mem (d,q,p) (Finset.mem_univ _)]
    · simp [slot, elementary, cycleSlots]
    · rintro ⟨a,i,b⟩ _ h
      have h' : (b,a,i) ≠ (p,d,q) := by
        intro he
        obtain ⟨rfl, rfl, rfl⟩ := Prod.mk.inj he |>.imp_right Prod.mk.inj
        exact h rfl
      change signs (a,i,b) * K a i b * (if (b,a,i) = (p,d,q) then 1 else 0) = 0
      rw [ite_eq_right h', mul_zero]
  unfold linearTerm
  rw [hs, hp, hc, hc']
  unfold signs
  split_ifs <;> ring

/-- Vary the independent metric-compatible component (p,d,q).
The two skew slots produce a factor of two. -/
theorem angular_response (K : Components) (hk : metricSkew K) (d p q : Fin 4) :
    linearTerm K (angular p d q) =
      2 * metricSign p * metricSign q *
        (torsion K d p q + liftTrace (contracted (torsion K)) d p q) := by
  rw [angular_term, elementary_term, elementary_term, hk q p d, hk p q d]
  unfold liftTrace
  rw [trace_of_torsion K hk, trace_of_torsion K hk]
  unfold torsion
  simp only [eq_comm]
  split_ifs <;> ring

/-- An exact symmetric difference of the raw curvature terms. -/
theorem curvature_variation (K : Components) (hk : metricSkew K) (d p q : Fin 4) (t : ℝ) :
    curvatureProduct (shifted K (angular p d q) t) -
      curvatureProduct (shifted K (angular p d q) (-t)) =
      2 * t * linearTerm K (angular p d q) := by
  have hv := angular_skew p d q
  rw [curvature_bulk _ (shifted_skew K _ hk hv t),
    curvature_bulk _ (shifted_skew K _ hk hv (-t)), bulk_expansion, bulk_expansion]
  ring

/-- For the action R/(2κ) + L_m, write the matter derivative on
each independent skew slot as −ηₚη_q sᵈₚq. Multiply by 2κ in the
stationarity condition. Physical use assumes κ ≠ 0. -/
theorem connection_stationarity (κ : ℝ) (K s : Components) (hk : metricSkew K)
    (stationary : ∀ d p q, linearTerm K (angular p d q) -
      2 * κ * metricSign p * metricSign q * s d p q = 0) :
    ∀ d p q, torsion K d p q + liftTrace (contracted (torsion K)) d p q = κ * s d p q := by
  intro d p q
  have h := stationary d p q
  rw [angular_response K hk] at h
  have hη (i : Fin 4) : metricSign i ≠ 0 := by unfold metricSign; split <;> norm_num
  apply mul_left_cancel₀ (show 2 * metricSign p * metricSign q ≠ 0 from
    mul_ne_zero (mul_ne_zero two_ne_zero (hη p)) (hη q))
  linarith only [h]

/-- The coefficient on the trace-adjusted source follows from the
action and the spin convention. It does not follow from dimensions. -/
theorem torsion_from_action (κ : ℝ) (K s : Components) (hk : metricSkew K)
    (stationary : ∀ d p q, linearTerm K (angular p d q) -
      2 * κ * metricSign p * metricSign q * s d p q = 0) :
    ∀ d p q, torsion K d p q = κ * spinSource s d p q :=
  solve_cartan κ (torsion K) s (connection_stationarity κ K s hk stationary)

end PhysJS.EinsteinCartan
