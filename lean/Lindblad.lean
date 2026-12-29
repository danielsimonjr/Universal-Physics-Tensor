/-
Copyright (c) 2026 Daniel Simon Jr.
Released under MIT license as described in the file LICENSE.
-/

import Mathlib.Basic.Complex.Basic
import Mathlib.LinearAlgebra.Matrix.ConjTranspose
import Mathlib.LinearAlgebra.Matrix.Hermitian
import Mathlib.LinearAlgebra.Matrix.Trace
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
  exact ⟨by field_simp [hlam] <;> ring, sq_nonneg _⟩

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

end PhysJS.Lindblad
