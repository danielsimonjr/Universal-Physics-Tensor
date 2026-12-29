# Verifying datasets and formulations for physical comparisons

The 2026-07-02 source review asked two questions about each proposed comparison.
Does the encoded equation actually predict the measured quantity? Can a reader trace
the value and uncertainty to a primary source? The review used web searches and
source documents. Where access stopped at a paywall, the table distinguishes
qualitative support from a verified numerical value.

## Verdict summary

| id | confrontation | bridge encoding (grep-verified) | dataset status | verdict |
|---|---|---|---|---|
| be-16 | Landauer erasure heat → k_BT ln2 | `E_min = k_B T ln2` (evaluator) ✓ | Bérut 2012 verified qualitatively; exact Fig.4 asymptote paywalled | **IN** (consistency) — 1 residual |
| be-37 | Shapiro delay / PPN γ | γ=1 Shapiro delay form ✓ | Cassini γ=1+(2.1±2.3)e-5 **fully verified** | **IN** (value) |
| be-48 | GRW rate vs collapse-model bound | `λ_GRW=λ_0·(m/m_0)`, λ_0=1e-16/s ✓ | LISA-Pathfinder CSL bound verified; **citation corrected** | **IN** (upper-bound) — model caveat |
| be-23 | Planckian α per material | `τ=ħ/(α k_B T)` ✓ | α≈1 verified; per-material rows paywalled | **IN** (table) — per-row residuals |
| be-38 | deep-MOND limit vs SPARC RAR | Milgrom force law, `a_0` INPUT ✓ | a_0=1.20e-10 verified | **CONTINGENT** — see note |
| be-12 | (BEC onset) | `λ_T=h/√(2πmkT)`, **no density n** | — | **DROP** — unconfrontable |
| be-42 | (Hawking temperature) | `T_H=ℏc³/8πGMk_B` ✓ but ~6e-8 K | no measured Hawking temp exists | **DROP** — unconfrontable |
| be-27 | (effective temperature) | `T_eff=T(1+Σ_active/k_BT)`, free Σ_active | — | **DROP** — parameter absorbs residual |

The table records what the 2026-07-02 source review could support. See the [confrontation registry](../../src/bridges/confrontations.ts) for implemented comparisons. A free parameter that can absorb the residual, an unobservable target or a missing input prevents an independent test.

## Verified datasets (primary sources)

- **be-37 Cassini Shapiro (fully verified, strongest addition).** Bertotti,
  Iess & Tortora, *Nature* 425:374–376 (2003). PPN γ = 1 + (2.1 ± 2.3)×10⁻⁵
  from the June-2002 solar-conjunction radio-link Shapiro delay. be-37 encodes
  the γ=1 GR Shapiro form, so the confrontation observable is the PPN γ: the
  bridge predicts γ=1 exactly; residual = (1 − 1.000021)/0.000023 ≈ −0.91σ →
  **within 1σ**. This is a value comparison against an independent observation.

- **be-48 LISA-Pathfinder collapse bound (verified; CITATION CORRECTED).**
  Carlesso, Bassi, Falferi & Vinante, arXiv **1606.03637**, *Phys. Rev. D*
  **95**:084054 (2017) — **the design-r1 citation "PRD 94:124036" was WRONG.**
  Bound: λ_CSL ≤ (2.96 ± 0.12)×10⁻⁸ s⁻¹ at correlation length r_C = 100 nm,
  frequency band 0.7–20 mHz; underlying data Armano et al., *PRL* 116:231101
  (2016). **Model caveat (must be in the confrontation docstring):** the bound
  is on the *CSL* rate; be-48 encodes the *GRW* single-nucleon rate
  λ_0 = 10⁻¹⁶ s⁻¹. GRW's rate sits ~8 orders below the exclusion → NOT
  excluded (upper-bound satisfied), but this is a weak/consistency check: the
  same LISA-Pathfinder bound overlaps Adler's proposed floor 10⁻⁸±² s⁻¹, i.e.
  GRW's original rate predicts no observable collapse — the experiment can only
  *fail to exclude* it, not confirm it. Upper-bound-kind, honestly caveated.

- **be-38 SPARC a₀ (value verified; confrontation contingent).** McGaugh,
  Lelli & Schombert, *PRL* 117:201101 (2016), arXiv 1609.05917. Radial
  acceleration relation characteristic scale g† = a₀ = 1.20×10⁻¹⁰ m s⁻²
  (combined 1σ ≈ 0.24–0.26×10⁻¹⁰ over 2693 points / 153 galaxies).
  **Contingency (Task-0 gate #1 special case):** be-38 encodes the Milgrom
  force law with `a_0` an INPUT; the honest confrontation is the bridge's
  deep-MOND limit `F → √(F_N·m·a_0)` reproducing the RAR `g_obs=√(g_bar·a_0)`.
  Whether this is a genuine confrontation or reduces to feeding the
  SPARC-fit a₀ back in (reproduction, not confrontation) must be decided at
  the be-38 TDD cycle against the paper's binned (g_bar, g_obs) table. If it
  reduces to a₀-reproduction, **be-38 drops** (→ 3→6).

## Residuals (verified qualitatively; specific number needs the paper at TDD)

- **be-16 Bérut asymptote.** Bérut et al., *Nature* 483:187–189 (2012),
  "Experimental verification of Landauer's principle." Triple-source-verified
  that the mean dissipated heat *saturates at the Landauer bound k_BT ln2 in
  the long-cycle limit*. The specific closest-approach value (Fig. 4) and its
  error bar are behind the Nature/HAL paywall (three fetch attempts blocked).
  Consistency-kind confrontation: assert the measured asymptote approaches
  k_BT ln2 from above at T≈300 K; the exact `approaches`/`fractionalGap`
  numbers can be used from Fig. 4 only if the source supports them.
- **be-23 per-material α rows.** Bruin et al., *Science* 339:804 (2013);
  Legros et al., *Nat. Phys.* 15:142 (2019). Verified: α ≈ 1 (order unity)
  across cuprates/heavy-fermions/2D systems. The per-material α values +
  uncertainties for the table rows must be checked against the papers’ figures
  with the corresponding sample conditions.

## Dropped (unconfrontable — verified by reading the encoding)

- **be-12** encodes `λ_T = h/√(2πmkT)` (a length of m,T). No density `n`, so
  the BEC-onset criterion `nλ³≈2.612` tests an equation the bridge doesn't
  hold; and a bare `λ_T` value is not a directly-measured observable
  (computing it = reproduction, excluded by G-3). Deferred to a future
  many-body-coherence BE entry (the module's own `known_issue`).
- **be-42** encodes `T_H = ℏc³/(8πGMk_B)` — real, but ≈6.17×10⁻⁸ K for a
  solar-mass BH. No astrophysical Hawking temperature has ever been measured
  (analogue-gravity systems measure an analogue T, a category mismatch with
  the astrophysical formula). Reproduction of the textbook value ≠
  confrontation. DROP.
- **be-27** encodes `T_eff = T(1 + Σ_active/(k_BT))` with `Σ_active` a
  system-specific free parameter that absorbs any residual — a confrontation
  can always be fit, so it carries no falsification power. DROP (defer until a
  parameter-free active-matter prediction exists).

## Requirements for a reproducible comparison

The Cassini measurement and the LISA Pathfinder bound test different observables and require different interpretations. Cite Carlesso et al. as *Phys. Rev. D* **95**, 084054 (2017), arXiv:1606.03637. Distinguish the CSL bound from the GRW prediction.

[BE-16](https://github.com/danielsimonjr/Universal-Physics-Tensor/issues/909) needs the measured asymptote and its uncertainty. [BE-23](https://github.com/danielsimonjr/Universal-Physics-Tensor/issues/910) needs per-material values before an aggregate can be replaced. [BE-38](https://github.com/danielsimonjr/Universal-Physics-Tensor/issues/911) requires an independence check before reusing a fitted acceleration scale. A theoretical value cannot stand in for a missing observation.
