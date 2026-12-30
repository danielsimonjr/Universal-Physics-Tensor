/-
Copyright (c) 2026 Daniel Simon Jr.
Released under MIT license as described in the file LICENSE.
-/

import Mathlib.Basic.Complex.Basic
import Mathlib.LinearAlgebra.Matrix.ConjTranspose
import Mathlib.LinearAlgebra.Matrix.Hermitian
import Mathlib.LinearAlgebra.Matrix.Trace
import Mathlib.Data.Matrix.Block
import Mathlib.LinearAlgebra.Matrix.PosDef
import Mathlib.Analysis.Complex.Order
import Mathlib.Analysis.SpecialFunctions.Exp
import Mathlib.Tactic.FieldSimp
import Mathlib.Tactic.Linarith
import Mathlib.Tactic.NormNum
import Mathlib.Tactic.Positivity
import Mathlib.Tactic.Ring

/-!
`be-11`. Property.

The encoded scalar is the rate `γ(λ) = γ₀ (λ/λ₀)²`. The entry is the
displayed GKSL generator, one channel, which the AST does not encode:

```
∂ρ/∂t = −(i/ℏ)[H, ρ] + γ (L ρ L† − ½ {L† L, ρ})
```

Its trace is zero. If `H` and `ρ` are Hermitian, so is the generator.
`L` need not be Hermitian. Dropping the anticommutator terms makes the
trace nonzero. Born–Markov coarse-graining is not this entry.
-/

namespace PhysJS.Lindblad

open Matrix Complex
open scoped Matrix

variable {n : Type*} [Fintype n]

/-- One channel of the displayed GKSL generator.
`ℏ` is real, as in the source. `L` is not assumed Hermitian. -/
noncomputable def lindblad (H L : Matrix n n ℂ) (γ ℏ : ℝ) (ρ : Matrix n n ℂ) : Matrix n n ℂ :=
  (-(I / (ℏ : ℂ))) • (H * ρ - ρ * H) +
    (γ : ℂ) • (L * ρ * Lᴴ - (1 / 2 : ℂ) • (Lᴴ * L * ρ + ρ * Lᴴ * L))

/-- The same generator with the anticommutator terms removed. -/
noncomputable def lindbladDrop (H L : Matrix n n ℂ) (γ ℏ : ℝ) (ρ : Matrix n n ℂ) : Matrix n n ℂ :=
  (-(I / (ℏ : ℂ))) • (H * ρ - ρ * H) + (γ : ℂ) • (L * ρ * Lᴴ)

/-- The displayed generator has trace zero, and it stays Hermitian when
`H` and `ρ` are Hermitian.

Covers the property of `be-11`. Not Born–Markov coarse-graining. -/
theorem preserve (H L ρ : Matrix n n ℂ) (γ ℏ : ℝ) :
    (lindblad H L γ ℏ ρ).trace = 0 ∧
      (H.IsHermitian → ρ.IsHermitian → (lindblad H L γ ℏ ρ).IsHermitian) := by
  refine ⟨?_, ?_⟩
  · unfold lindblad
    rw [trace_add, trace_smul, trace_smul]
    have hcomm : (H * ρ - ρ * H).trace = 0 := by
      rw [trace_sub, trace_mul_comm H ρ]
      simp
    have hdis : (L * ρ * Lᴴ - (1 / 2 : ℂ) • (Lᴴ * L * ρ + ρ * Lᴴ * L)).trace = 0 := by
      rw [trace_sub, trace_smul, trace_add]
      have hcycle : (L * ρ * Lᴴ).trace = (Lᴴ * L * ρ).trace := by
        simpa [mul_assoc] using trace_mul_cycle L ρ Lᴴ
      have hswap : (ρ * Lᴴ * L).trace = (Lᴴ * L * ρ).trace := by
        rw [mul_assoc, trace_mul_comm]
      rw [hcycle, hswap]
      ring
    rw [hcomm, hdis]
    simp
  · intro hH hρ
    rw [IsHermitian, lindblad, conjTranspose_add]
    congr 1
    · rw [conjTranspose_smul]
      have hC : (H * ρ - ρ * H)ᴴ = -(H * ρ - ρ * H) := by
        simp [conjTranspose_sub, conjTranspose_mul, hH.eq, hρ.eq, neg_sub]
      have hstar : star (-(I / (ℏ : ℂ))) = I / (ℏ : ℂ) := by
        simp [conj_ofReal, conj_I, neg_div]
      rw [hC, hstar, smul_neg, neg_smul]
    · rw [conjTranspose_smul]
      have hγ : star (γ : ℂ) = (γ : ℂ) := by simp [conj_ofReal]
      rw [hγ]
      congr 1
      rw [conjTranspose_sub, conjTranspose_smul]
      have hhalf : star ((1 / 2 : ℂ)) = (1 / 2 : ℂ) := by simp
      rw [hhalf]
      congr 1
      · simp [conjTranspose_mul, conjTranspose_conjTranspose, hρ.eq, mul_assoc]
      · simp [conjTranspose_add, conjTranspose_mul, conjTranspose_conjTranspose, hρ.eq, mul_assoc,
          add_comm]

/-- Dropping the anticommutator leaves a nonzero trace. `n ≠ 0` so the
identity has a nonzero trace. -/
theorem wrong_dictionary_drop_anticommutator (n : ℕ) (hn : n ≠ 0) (ℏ : ℝ) :
    (lindbladDrop (0 : Matrix (Fin n) (Fin n) ℂ) 1 (1 : ℝ) ℏ 1).trace ≠ 0 := by
  have htr : (lindbladDrop (0 : Matrix (Fin n) (Fin n) ℂ) 1 (1 : ℝ) ℏ 1).trace = n := by
    simp [lindbladDrop, trace_one, conjTranspose_one, mul_one, sub_self, smul_zero, zero_add]
  rw [htr]
  exact Nat.cast_ne_zero.mpr hn

/-! ## A fresh-ancilla dephasing model

One step of duration u² uses a new two-level ancilla. In the interaction
picture, a branch applies a unitary U and the orthogonal branch leaves
the system alone. The two real amplitudes parameterize a rotation by
twice the arctangent of g u / 2. Here g is a coupling amplitude in
inverse square-root time. Discarding the ancilla adds the *probabilities*.
This is a specific collision model, not a general bath approximation.
-/

open Filter Topology

noncomputable def stay (g u : ℝ) : ℝ :=
  (1 - (g * u / 2) ^ 2) / (1 + (g * u / 2) ^ 2)

noncomputable def jump (g u : ℝ) : ℝ :=
  g * u / (1 + (g * u / 2) ^ 2)

theorem branch_weights (g u : ℝ) :
    stay g u ^ 2 + jump g u ^ 2 = 1 := by
  have hd : 0 < 1 + (g * u / 2) ^ 2 := by positivity
  unfold stay jump
  field_simp [hd.ne']
  ring

/-- A unitary kick reduces the anticommutator to the loss of the
original state. The Hermitian Hamiltonian is zero in this picture. -/
theorem kick_generator [DecidableEq n] (U ρ : Matrix n n ℂ)
    (hU : Uᴴ * U = 1) (γ ℏ : ℝ) :
    lindblad 0 U γ ℏ ρ = (γ : ℂ) • (U * ρ * Uᴴ - ρ) := by
  have hhalf : (1 / 2 : ℂ) • (ρ + ρ) = ρ := by
    rw [← two_smul ℂ ρ, smul_smul]
    norm_num
  unfold lindblad
  rw [mul_assoc ρ Uᴴ U, hU, one_mul, mul_one, hhalf]
  simp

/-- x and y are expectations of any Hermitian observable in ρ and
UρU†. Exact finite-step identity before taking the weak limit. -/
theorem collision_difference (g u x y : ℝ) (hu : u ≠ 0) :
    (stay g u ^ 2 * x + jump g u ^ 2 * y - x) / u ^ 2 =
      (g / (1 + (g * u / 2) ^ 2)) ^ 2 * (y - x) := by
  have hn : stay g u ^ 2 = 1 - jump g u ^ 2 := by
    linarith only [branch_weights g u]
  rw [hn]
  unfold jump
  have hd : 0 < 1 + (g * u / 2) ^ 2 := by positivity
  field_simp [hu, hd.ne']
  ring

/-- Weak collisions yield the GKSL expectation rate g²(y−x).
Independence of the discarded ancilla is a model assumption. -/
theorem collision_limit (g x y : ℝ) :
    Tendsto (fun u : ℝ => (stay g u ^ 2 * x + jump g u ^ 2 * y - x) / u ^ 2)
      (𝓝[>] 0) (𝓝 (g ^ 2 * (y - x))) := by
  have hu : Tendsto (fun u : ℝ => u) (𝓝[>] 0) (𝓝 0) :=
    tendsto_id.mono_left nhdsWithin_le_nhds
  have hbase : Tendsto (fun u : ℝ => g * u / 2) (𝓝[>] 0) (𝓝 0) := by
    have h := (hu.const_mul g).mul_const (2 : ℝ)⁻¹
    simpa [mul_zero, zero_mul, div_eq_mul_inv, mul_assoc] using h
  have hd : Tendsto (fun u : ℝ => 1 + (g * u / 2) ^ 2) (𝓝[>] 0) (𝓝 1) := by
    have h : Tendsto (fun u : ℝ => 1 + (g * u / 2) ^ 2) (𝓝[>] 0) (𝓝 (1 + (0 : ℝ) ^ 2)) :=
      (tendsto_const_nhds : Tendsto (fun _ : ℝ => (1 : ℝ)) (𝓝[>] 0) (𝓝 1)).add (hbase.pow 2)
    simpa using h
  have hg : Tendsto (fun _ : ℝ => g) (𝓝[>] 0) (𝓝 g) := tendsto_const_nhds
  have h : Tendsto (fun u : ℝ => (g / (1 + (g * u / 2) ^ 2)) ^ 2 * (y - x))
      (𝓝[>] 0) (𝓝 (g ^ 2 * (y - x))) := by
    have hr : Tendsto (fun u : ℝ => g / (1 + (g * u / 2) ^ 2)) (𝓝[>] 0) (𝓝 g) := by
      have hdiv := hg.div hd one_ne_zero
      simp only [div_one] at hdiv
      refine hdiv.congr' ?_
      filter_upwards with u
      rfl
    exact (hr.pow 2).mul_const (y - x)
  refine h.congr' ?_
  filter_upwards [self_mem_nhdsWithin] with u hu'
  exact (collision_difference g u x y (Set.mem_Ioi.mp hu').ne').symm

/-- Linear amplitude scaling gives the catalog's quadratic rate with
γ₀ = g₀². Nonnegative branch probabilities preserve nonnegative
expectations of a positive observable. -/
theorem coupling_rate (g₀ lam0 lam : ℝ) (hlam : lam0 ≠ 0) :
    (g₀ / lam0 * lam) ^ 2 = g₀ ^ 2 * (lam / lam0) ^ 2 ∧
    0 ≤ (g₀ / lam0 * lam) ^ 2 := by
  exact ⟨by field_simp [hlam], sq_nonneg _⟩

/-- In the |+⟩ state, the |−⟩ projector has x=0 and y=1 after a Z kick.
At g=1, u=2 the kick is certain. A negative rate would instead give a
negative derivative at a population minimum. -/
theorem population_control :
    (∀ g u x y : ℝ, 0 ≤ x → 0 ≤ y → 0 ≤ stay g u ^ 2 * x + jump g u ^ 2 * y) ∧
    jump 1 2 ^ 2 = 1 ∧ (-1 : ℝ) * (1 - 0) < 0 := by
  refine ⟨?_, ?_, ?_⟩
  · intro g u x y hx hy
    exact add_nonneg (mul_nonneg (sq_nonneg _) hx) (mul_nonneg (sq_nonneg _) hy)
  · norm_num [jump]
  · norm_num

/-! ## Dilation, reduced map and repeated dephasing

The index sum gives the two ancilla sectors. In the interaction picture
the incoming state has only its upper left block occupied. The partial
trace discards the off-diagonal ancilla blocks. No probabilistic mixture
or rate is postulated in this construction.
-/

open scoped ComplexOrder

variable [DecidableEq n]

/-- Joint collision on the two ancilla sectors. -/
noncomputable def rotation (U : Matrix n n ℂ) (a b : ℝ) : Matrix (n ⊕ n) (n ⊕ n) ℂ :=
  fromBlocks ((a : ℂ) • (1 : Matrix n n ℂ)) ((-(b : ℂ)) • Uᴴ)
    ((b : ℂ) • U) ((a : ℂ) • (1 : Matrix n n ℂ))

/-- The joint map is an isometry on the full finite-dimensional space. -/
theorem rotation_isometry (U : Matrix n n ℂ) (a b : ℝ)
    (hw : a ^ 2 + b ^ 2 = 1) (hl : Uᴴ * U = 1) (hr : U * Uᴴ = 1) :
    (rotation U a b)ᴴ * rotation U a b = 1 := by
  have hs : (a : ℂ) * a + (b : ℂ) * b = 1 := by
    simpa only [ofReal_add, ofReal_pow, ofReal_one, ofReal_mul, pow_two] using congrArg Complex.ofReal hw
  have hstar (r : ℝ) : star (r : ℂ) = r := by simp
  refine Eq.trans ?_ (fromBlocks_one (l := n) (m := n) (α := ℂ))
  unfold rotation
  rw [fromBlocks_conjTranspose, fromBlocks_multiply, fromBlocks_inj]
  simp only [conjTranspose_smul, conjTranspose_one, conjTranspose_conjTranspose, star_neg,
    hstar, Matrix.smul_mul, Matrix.mul_smul, one_mul, mul_one, hl, hr, smul_smul]
  refine ⟨?_, ?_, ?_, ?_⟩
  · rw [← add_smul, hs, one_smul]
  · rw [← add_smul]
    convert zero_smul ℂ Uᴴ using 2
    ring
  · rw [← add_smul]
    convert zero_smul ℂ U using 2
    ring
  · rw [← add_smul, neg_mul_neg, add_comm, hs, one_smul]

/-- Sum the two diagonal ancilla blocks. -/
def discard (R : Matrix (n ⊕ n) (n ⊕ n) ℂ) : Matrix n n ℂ :=
  R.toBlocks₁₁ + R.toBlocks₂₂

/-- Reset the ancilla, apply the joint unitary, trace out the ancilla. -/
noncomputable def collide (U : Matrix n n ℂ) (a b : ℝ) (ρ : Matrix n n ℂ) :=
  discard (rotation U a b * fromBlocks ρ 0 0 (0 : Matrix n n ℂ) * (rotation U a b)ᴴ)

/-- Obtain the two Kraus terms by block multiplication. -/
theorem discard_branches (U ρ : Matrix n n ℂ) (a b : ℝ) :
    collide U a b ρ =
      ((a : ℂ) • (1 : Matrix n n ℂ)) * ρ * ((a : ℂ) • (1 : Matrix n n ℂ))ᴴ +
        ((b : ℂ) • U) * ρ * ((b : ℂ) • U)ᴴ := by
  unfold collide discard rotation
  rw [fromBlocks_conjTranspose, fromBlocks_multiply, fromBlocks_multiply,
    toBlocks_fromBlocks₁₁, toBlocks_fromBlocks₂₂]
  simp only [mul_zero, zero_mul, add_zero]

theorem reduced_map (U ρ : Matrix n n ℂ) (a b : ℝ) :
    collide U a b ρ = ((a : ℂ) ^ 2) • ρ + ((b : ℂ) ^ 2) • (U * ρ * Uᴴ) := by
  have hstar (r : ℝ) : star (r : ℂ) = r := by simp
  rw [discard_branches]
  simp only [conjTranspose_smul, conjTranspose_one, hstar, Matrix.smul_mul,
    Matrix.mul_smul, one_mul, mul_one, smul_smul, pow_two]

theorem reduced_trace (U ρ : Matrix n n ℂ) (a b : ℝ)
    (hw : a ^ 2 + b ^ 2 = 1) (hl : Uᴴ * U = 1) :
    (collide U a b ρ).trace = ρ.trace := by
  have hs : (a : ℂ) ^ 2 + (b : ℂ) ^ 2 = 1 := by
    simpa only [ofReal_add, ofReal_pow, ofReal_one] using congrArg Complex.ofReal hw
  have hc : (U * ρ * Uᴴ).trace = ρ.trace := by
    rw [trace_mul_comm, ← mul_assoc, hl, one_mul]
  rw [reduced_map, trace_add, trace_smul, trace_smul, hc, ← add_smul, hs, one_smul]

/-- The kick acts on the system and leaves any spectator indices alone. -/
noncomputable def liftedKick {m : Type*} [DecidableEq m] (U : Matrix n n ℂ) :
    Matrix (n × m) (n × m) ℂ :=
  Matrix.of fun i j => if i.2 = j.2 then U i.1 j.1 else 0

/-- A block of a state indexed by two fixed spectator labels. -/
def spectatorBlock {m : Type*} (ρ : Matrix (n × m) (n × m) ℂ) (v w : m) : Matrix n n ℂ :=
  Matrix.of fun i j => ρ (i, v) (j, w)

/-- Every block, including off-diagonal spectator coherences, evolves
under exactly the same system map. This identifies the amplification. -/
theorem spectator_action {m : Type*} [Fintype m] [DecidableEq m]
    (U : Matrix n n ℂ) (a b : ℝ) (ρ : Matrix (n × m) (n × m) ℂ) (v w : m) :
    spectatorBlock (collide (liftedKick U) a b ρ) v w =
      collide U a b (spectatorBlock ρ v w) := by
  rw [reduced_map, reduced_map]
  ext i j
  simp [spectatorBlock, liftedKick, Matrix.mul_apply, Fintype.sum_prod_type,
    Matrix.conjTranspose_apply, apply_ite (starRingEnd ℂ), mul_ite, ite_mul]

/-- Complete positivity in finite dimensions. The input may be entangled.
The two enlarged Kraus operators are aI and b(U ⊗ I). -/
theorem spectator_positivity {m : Type*} [Fintype m] [DecidableEq m]
    (U : Matrix n n ℂ) (a b : ℝ) (ρ : Matrix (n × m) (n × m) ℂ) (hρ : ρ.PosSemidef) :
    (collide (liftedKick U) a b ρ).PosSemidef := by
  rw [discard_branches]
  exact (hρ.mul_mul_conjTranspose_same _).add (hρ.mul_mul_conjTranspose_same _)

/-- Two sectors, with an arbitrary degeneracy in each. -/
noncomputable def phaseKick (q : n → Bool) : Matrix n n ℂ :=
  diagonal (fun i => if q i then -1 else 1)

theorem phase_unitary (q : n → Bool) :
    (phaseKick q)ᴴ * phaseKick q = 1 ∧ phaseKick q * (phaseKick q)ᴴ = 1 := by
  have ha : (phaseKick q)ᴴ = phaseKick q := by
    unfold phaseKick
    rw [diagonal_conjTranspose]
    congr 1
    funext i
    change star (if q i then (-1 : ℂ) else 1) = _
    cases q i <;> simp
  rw [ha]
  have hu : phaseKick q * phaseKick q = 1 := by
    unfold phaseKick
    rw [diagonal_mul_diagonal]
    ext i j
    by_cases hij : i = j
    · subst j
      cases h : q i <;> simp [h]
    · simp [one_apply, hij]
  exact ⟨hu, hu⟩

/-- Exact propagation of each entry of the reduced density matrix. -/
theorem repeated_phase (q : n → Bool) (g u : ℝ) (ρ : Matrix n n ℂ) (i j : n) (N : ℕ) :
    ((collide (phaseKick q) (stay g u) (jump g u))^[N] ρ) i j =
      ((if q i = q j then (1 : ℝ) else 1 - 2 * jump g u ^ 2 : ℝ) : ℂ) ^ N * ρ i j := by
  have hw : (stay g u : ℂ) ^ 2 + (jump g u : ℂ) ^ 2 = 1 := by
    simpa only [ofReal_add, ofReal_pow, ofReal_one] using
      congrArg Complex.ofReal (branch_weights g u)
  have ha : (stay g u : ℂ) ^ 2 = 1 - (jump g u : ℂ) ^ 2 :=
    eq_sub_of_add_eq hw
  induction N with
  | zero => simp
  | succ N ih =>
    rw [Function.iterate_succ_apply', reduced_map, Matrix.add_apply, Matrix.smul_apply,
      Matrix.smul_apply, smul_eq_mul, smul_eq_mul]
    unfold phaseKick at *
    rw [diagonal_conjTranspose, Matrix.mul_diagonal, Matrix.diagonal_mul, ih, ha]
    cases hi : q i <;> cases hj : q j <;> simp [hj, pow_succ] <;> ring

/-! ## Uniform finite-time control

For x = g²u² the coherence multiplier is 1 − 2x/(1+x/4)².
Its distance from exp(−2x) is at most 6x² on 2x ≤ 1. Both
multipliers have absolute value at most one, so the step errors
accumulate at most linearly on any fixed physical time interval.
-/

lemma jump_probability (g u : ℝ) :
    jump g u ^ 2 = (g ^ 2 * u ^ 2) / (1 + g ^ 2 * u ^ 2 / 4) ^ 2 := by
  unfold jump
  rw [div_pow, mul_pow, show (g * u / 2) ^ 2 = g ^ 2 * u ^ 2 / 4 by ring]

/-- The exact generator at finite step u² uses the microscopic amplitude
g/(1+g²u²/4); the limit of the coefficient is g². -/
theorem collision_generator (U ρ : Matrix n n ℂ) (g u ℏ : ℝ) (hl : Uᴴ * U = 1) :
    collide U (stay g u) (jump g u) ρ - ρ =
      ((u : ℂ) ^ 2) • lindblad 0 U (g ^ 2 / (1 + g ^ 2 * u ^ 2 / 4) ^ 2) ℏ ρ := by
  have hw : (stay g u : ℂ) ^ 2 + (jump g u : ℂ) ^ 2 = 1 := by
    simpa only [ofReal_add, ofReal_pow, ofReal_one] using
      congrArg Complex.ofReal (branch_weights g u)
  have hprob : (u : ℂ) ^ 2 * ((g ^ 2 / (1 + g ^ 2 * u ^ 2 / 4) ^ 2 : ℝ) : ℂ) =
      (jump g u : ℂ) ^ 2 := by
    rw [← ofReal_pow, ← ofReal_mul, ← ofReal_pow, jump_probability]
    congr 1
    ring
  rw [reduced_map, kick_generator U ρ hl, smul_smul, hprob, smul_sub]
  have hρ := congrArg (fun c : ℂ => c • ρ) hw
  simp only [add_smul, one_smul] at hρ
  rw [eq_sub_of_add_eq hρ]
  abel

lemma phase_step_error (x : ℝ) (hx : 0 ≤ x) (h : 2 * x ≤ 1) :
    |(1 - 2 * (x / (1 + x / 4) ^ 2)) - Real.exp (-2 * x)| ≤ 6 * x ^ 2 := by
  have hd : 0 < (1 + x / 4) ^ 2 := by positivity
  have hp : x / (1 + x / 4) ^ 2 ≤ x := by
    rw [div_le_iff₀ hd]
    exact le_mul_of_one_le_right hx (by nlinarith [sq_nonneg x])
  have hl : x - x ^ 2 ≤ x / (1 + x / 4) ^ 2 := by
    rw [le_div_iff₀ hd]
    have he : x - (x - x ^ 2) * (1 + x / 4) ^ 2 =
        x ^ 2 * (8 + 7 * x + x ^ 2) / 16 := by ring
    exact sub_nonneg.mp (he.symm ▸ (show 0 ≤ x ^ 2 * (8 + 7 * x + x ^ 2) / 16 by positivity))
  have ht := abs_le.mp (Real.abs_exp_sub_one_sub_id_le (x := -2 * x)
    (abs_le.mpr ⟨by linarith, by linarith⟩))
  apply abs_le.mpr
  constructor <;> nlinarith [ht.1, ht.2, sq_nonneg x]

lemma powers_error (r s : ℝ) (hr : |r| ≤ 1) (hs : |s| ≤ 1) (N : ℕ) :
    |r ^ N - s ^ N| ≤ N * |r - s| := by
  induction N with
  | zero => simp
  | succ N ih =>
    rw [pow_succ, pow_succ, Nat.cast_succ]
    have hsN : |s ^ N| ≤ 1 := by
      rw [abs_pow]
      exact pow_le_one₀ (abs_nonneg _) hs
    calc
      _ = |(r ^ N - s ^ N) * r + s ^ N * (r - s)| := by congr 1; ring
      _ ≤ |(r ^ N - s ^ N) * r| + |s ^ N * (r - s)| := abs_add_le _ _
      _ ≤ (N : ℝ) * |r - s| * 1 + 1 * |r - s| := by
        rw [abs_mul, abs_mul]
        exact add_le_add (mul_le_mul ih hr (abs_nonneg _) (by positivity))
          (mul_le_mul_of_nonneg_right hsN (abs_nonneg _))
      _ = _ := by ring

/-- The bound vanishes with the mesh u², uniformly for N u² ≤ T.
The phase decay rate is twice the GKSL jump coefficient. -/
theorem bounded_time_dephasing (g u T : ℝ) (N : ℕ)
    (ht : (N : ℝ) * u ^ 2 ≤ T) (hstep : 2 * (g ^ 2 * u ^ 2) ≤ 1) :
    |(1 - 2 * jump g u ^ 2) ^ N - Real.exp (-2 * g ^ 2 * ((N : ℝ) * u ^ 2))| ≤
      6 * g ^ 4 * T * u ^ 2 := by
  have hr : |1 - 2 * jump g u ^ 2| ≤ 1 := by
    apply abs_le.mpr
    constructor <;> nlinarith [branch_weights g u, sq_nonneg (stay g u), sq_nonneg (jump g u)]
  have hs : |Real.exp (-2 * (g ^ 2 * u ^ 2))| ≤ 1 := by
    rw [Real.abs_exp, Real.exp_le_one_iff]
    exact mul_nonpos_of_nonpos_of_nonneg (by norm_num) (by positivity)
  have he : |(1 - 2 * jump g u ^ 2) - Real.exp (-2 * (g ^ 2 * u ^ 2))| ≤
      6 * (g ^ 2 * u ^ 2) ^ 2 := by
    rw [jump_probability]
    exact phase_step_error _ (by positivity) hstep
  rw [show -2 * g ^ 2 * ((N : ℝ) * u ^ 2) = N * (-2 * (g ^ 2 * u ^ 2)) by ring,
    Real.exp_nat_mul]
  calc
    _ ≤ _ := powers_error _ _ hr hs N
    _ ≤ (N : ℝ) * (6 * (g ^ 2 * u ^ 2) ^ 2) :=
      mul_le_mul_of_nonneg_left he (by positivity)
    _ = 6 * g ^ 4 * ((N : ℝ) * u ^ 2) * u ^ 2 := by ring
    _ ≤ _ := mul_le_mul_of_nonneg_right (mul_le_mul_of_nonneg_left ht (by positivity))
      (sq_nonneg _)

/-- A kick proportional to identity produces no dephasing even
at nonzero coupling. The system operator is a substantive input. -/
theorem identity_control (g u : ℝ) (ρ : Matrix n n ℂ) :
    collide 1 (stay g u) (jump g u) ρ = ρ := by
  have hw : (stay g u : ℂ) ^ 2 + (jump g u : ℂ) ^ 2 = 1 := by
    simpa only [ofReal_add, ofReal_pow, ofReal_one] using
      congrArg Complex.ofReal (branch_weights g u)
  rw [reduced_map, one_mul, conjTranspose_one, mul_one, ← add_smul, hw, one_smul]

end PhysJS.Lindblad
