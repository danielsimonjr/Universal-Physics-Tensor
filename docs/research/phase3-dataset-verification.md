# Verifying datasets and formulations for physical comparisons

The 2026-07-02 source review asked two questions about each proposed comparison.
Does the encoded equation actually predict the measured quantity? Can a reader trace
the value and uncertainty to a primary source? The assessments below distinguish
observations, model-dependent inferences and reproductions using a fitted parameter.

## Verdict summary

| id | confrontation | bridge encoding (grep-verified) | dataset status | verdict |
|---|---|---|---|---|
| be-16 | Landauer erasure heat | E_min = k_B T ln 2 | Conditional finite-cycle heat and a fitted intercept | Descriptive only. Incomplete reset and no uncertainty on the free intercept. |
| be-37 | Shapiro delay / PPN γ | γ=1 Shapiro delay form ✓ | Cassini γ=1+(2.1±2.3)e-5 **fully verified** | **IN** (value) |
| be-48 | GRW rate vs collapse-model bound | `λ_GRW=λ_0·(m/m_0)`, λ_0=1e-16/s ✓ | LISA-Pathfinder CSL bound verified; **citation corrected** | **IN** (upper-bound) — model caveat |
| be-23 | Transport coefficient | ℏ/τ = α k_B T | Legros et al., Table 1 | Compare each inference to the fixed α = 1 reference. No measured lifetime or precision verdict. |
| be-38 | Deep-MOND scaling | a₀ is an input | SPARC binned radial acceleration relation | Reproduction only. Calibration and evaluation overlap. |
| be-12 | (BEC onset) | `λ_T=h/√(2πmkT)`, **no density n** | — | **DROP** — unconfrontable |
| be-42 | (Hawking temperature) | `T_H=ℏc³/8πGMk_B` ✓ but ~6e-8 K | no measured Hawking temp exists | **DROP** — unconfrontable |
| be-27 | (effective temperature) | `T_eff=T(1+Σ_active/k_BT)`, free Σ_active | — | **DROP** — parameter absorbs residual |

See the [confrontation registry](../../src/bridges/confrontations.ts) for implemented comparisons. A free parameter that can absorb the residual, an unobservable target or a missing input prevents an independent test.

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

## Reset heat for BE-16

[Bérut et al., Nature 483, 187–189 (2012)](https://doi.org/10.1038/nature10872)
plot the relevant series in [Figure 3c](https://media.springernature.com/full/springer-static/image/art%3A10.1038%2Fnature10872/MediaObjects/41586_2012_Article_BFnature10872_Fig3_HTML.jpg).
The final open circle at 40 s reads approximately 0.60 ± 0.15 in units of
k_B T. This is a graphical readout. The dashed line is the ideal limit.
The original figure was accessible separately from the article text.
[Bérut, Petrosyan and Ciliberto, Fig. 8 and Eq. 15, pp. 12–14 (2015)](https://arxiv.org/pdf/1503.06537#page=13)
give the corresponding numerical example and distinguish two means.

- At force duration τ = 40 s (42 s including the two one-second ramps,
  pp. 6–7), success at the end of forcing is about 80%. The successful subset
  gives 0.59 k_B T. The ±0.15 k_B T bars estimate reproducibility at fixed
  parameters. They do not give the uncertainty of an extrapolation.
- Averaging **all** trajectories gives 0.26 k_B T. For an unbiased initial
  bit and final success probability p, the partial-reset bound in k_B T units
  is ln 2 + p ln p + (1 − p) ln(1 − p), about 0.193 at p = 0.8.
  Comparing 0.26 directly with 0.693 would use the wrong final state.
- The optimized series has 95% ≤ success < 99% and conditions on success.
  Fitting ln 2 + B/τ imposes the desired intercept. A free two-parameter fit
  gives A = 0.72 k_B T, 3.87% above ln 2. The authors do not supply an error
  on A in that analysis. The free fit describes an approximation to perfect
  erasure. No residual in standard deviations follows.

The temperature cancels for Q/(k_B T). The paper's 300 K example sets the
energy scale only. No separately calibrated bath temperature or error for this
point is inferred. The replay uses that example to check normalization. The
catalog comparison requires an unconditional mean for the specified reset
with a reported uncertainty and no imposed intercept. These data do not
supply it. Heat dissipation does not select a photon emission channel.

## Transport coefficients for BE-23

[Legros et al., Nature Physics 15, 142–147 (2019), Table 1, p. 15](https://arxiv.org/pdf/1805.02512#page=15)
report the low-temperature normal-state sheet slope S = A₁/d and a model slope
S₁ = (m*/n d) k_B/(e² ℏ). Their α = S/S₁ assumes a Drude transport lifetime
with ℏ/τ = α k_B T. A coefficient of the inelastic linear term need not describe
the total lifetime including elastic scattering. This is a slope limit, not
a measurement of τ at T = 0 or a measurement of a quantum lifetime.

The table below transcribes the input columns. Density is in 10²⁷ m⁻³,
mass in electron masses and slopes in Ω/K. Values of p and x denote hole
and electron doping. Temperature windows describe the data shown or stated
in Fig. 1, the Methods and Supplementary §§3–10. They are not inferred
exact regression cutoffs.

| Sample | n | m* | S | S₁ | Conditions and limits |
|---|---:|---:|---:|---:|---|
| Bi2212 p=0.23 | 6.8 | 8.4±1.6 | 8.0±0.9 | 7.4±1.4 | 55 T data, extrapolated to zero field, linear from about 120 K to 18 K |
| Bi2201 p≈0.4 | 3.5 | 7±1.5 | 8±2 | 8±2 | Two crystals near T_c ≈ 7 K, fit bounds unspecified. Mass estimate from a different doping (T_c = 19 K). |
| LSCO p=0.26 | 7.8 | 9.8±1.7 | 8.2±1.0 | 8.9±1.8 | 18 T, linear regime below about 30 K |
| Nd-LSCO p=0.24 | 7.9 | 12±4 | 7.4±0.8 | 10.6±3.7 | 16 T, Fig. 1a shows about 10–100 K. Separate 33 T check. |
| PCCO x=0.17 | 8.8 | 2.4±0.1 | 1.7±0.3 | 2.1±0.1 | 16 T, low T to about 32 K shown in Fig. 1d, zero-field check |
| LCCO x=0.15 | 9.0 | 3.0±0.3 | 3.0±0.45 | 2.6±0.3 | 8 T, low T to about 32 K shown in Fig. 1d, zero-field check |
| (TMTSF)₂PF₆, 11 kbar | 1.4 | 1.15±0.2 | 2.8±0.3 | 2.8±0.4 | Approximately 0.1–8 K, interlayer spacing 1.35 nm |

Run `upt confront be-23 --json` for the last column of the paper and each
absolute deviation from unity divided by its quoted error. The catalog uses
the printed coefficients and errors. Recomputing S/S₁ to one decimal place
checks each coefficient independently of its transcription. The table field
`sigma` holds the quoted error without assuming a Gaussian sampling distribution.
For instance, Nd-LSCO gives 7.4/10.6 ≈ 0.70 and |1 − 0.7|/0.4 = 0.75 error bars.

Geometry contributes to S (10% for the Methods hole-doped fits, 15% thickness
estimate for the electron-doped films). Both slopes involve plane spacing.
PCCO and LCCO share assumptions about the NCCO mass trend. Effective masses,
carrier densities and slopes may use different specimens. The table gives no
joint covariance. Do not treat these rows as independent replications or derive
a pooled significance. α = 1 is the fixed Planckian reference. BE-23 leaves its
coefficient free. Agreement in scale establishes no universal microscopic mechanism.

## SPARC overlap for BE-38

[McGaugh, Lelli and Schombert (2016), Eq. 4 and Table I](https://arxiv.org/pdf/1609.05917)
fit 2,693 radii in 153 galaxies, obtaining g† = (1.20 ± 0.02 random ± 0.24
systematic) × 10⁻¹⁰ m s⁻². The systematic term reflects stellar mass-to-light
normalization. The [SPARC archive](https://astroweb.case.edu/SPARC/) identifies
the [unbinned data](https://astroweb.case.edu/SPARC/RAR.mrt) and
[bin means](https://astroweb.case.edu/SPARC/RARbins.mrt) as the same sample.
Neither table identifies a held-out galaxy. Setting a₀ = g† and testing those
bins reuses calibration data.

Use g_obs = V²/R from the rotation curve and g_bar from the baryonic mass
model, both in m s⁻². With x = g_bar/a₀, the catalog multiplies g_bar by
√((1 + √(1 + 4/x²))/2). The paper instead divides g_bar by
1 − exp(−√x). Both approach √(g_bar a₀) at small x, with different
finite-x corrections. Select x ≤ 0.05 on the reported **bin means** for a
descriptive comparison. This cut keeps the catalog correction to the leading
term below 1.3%. It was chosen for illustration after inspecting the table.

| log₁₀ g_bar | log₁₀ g_obs | Spread (dex) | Radii | log₁₀ g_obs − log₁₀ √(g_bar a₀) |
|---:|---:|---:|---:|---:|
| −11.69 | −10.75 | 0.18 | 75 | 0.0554 |
| −11.48 | −10.70 | 0.16 | 191 | 0.0004 |
| −11.26 | −10.57 | 0.15 | 308 | 0.0204 |

These differences evaluate a nonlinear function at rounded bin means.
The spread is neither an error on a mean nor an independent likelihood per
radius. A new test would freeze the mass model, a₀ and selection before
examining external galaxies, or refit on a training set disjoint by galaxy.
Use residuals in log acceleration, propagate both axes and their covariance
and model distance and inclination jointly for all radii of a galaxy. Sample
the shared stellar normalization and the calibration uncertainty together to
avoid double counting. Report galaxy-level residuals against the deep limit
and the full relation separately. A new binning of the same galaxies does
not implement that split.

## Reproducing the numerical checks

After `bun run build`, run `node tools/dataset-replay.mjs`. The script checks
the catalog expressions and the two published summaries. Its synthetic
controls distinguish imposed and free intercepts, incomplete samples and
overlapping study populations. Reducing the measured unconditional mean by
0.10 k_B T reverses its ordering against the partial bound. Copying the
theoretical full-reset energy gives zero discrepancy but fails the source check. The source table itself cannot certify a
disjoint population. The registry therefore contains neither of these
reproductions.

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

See the source reviews for [BE-16](https://github.com/danielsimonjr/Universal-Physics-Tensor/issues/909), [BE-23](https://github.com/danielsimonjr/Universal-Physics-Tensor/issues/910) and [BE-38](https://github.com/danielsimonjr/Universal-Physics-Tensor/issues/911). A theoretical value cannot stand in for a missing observation.
