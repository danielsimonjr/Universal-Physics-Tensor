# Bohr-width review for gas-phase malonaldehyde

**The physical width substitution remains unresolved.** The published action supports a quantitative comparison within a simplified potential. An independent splitting permits a sensitivity check under a frozen prefactor. The model does not identify a physical proton width or a comparable kinetic rate. This review keeps the candidate's existing evidence status.

## Source selection

- Wang, Braams, Bowman, Carter and Tew report an electronic saddle height of 4.1 kcal/mol on a full-dimensional ab initio surface. The open archive contains geometries and energies. The saddle height is relative to the potential minimum. This review did not establish a one-dimensional physical coordinate, turning points at the selected state energy, or joint width-height uncertainties on that surface. The review input therefore supplies only the saddle height as metadata. [2008 paper](https://doi.org/10.1063/1.2937732) · [QM-22 archive](https://doi.org/10.60732/e77ca63e)
- Eraković et al. report an action of $8.11\hbar$ and an along-path peak of $4756\,\mathrm{cm}^{-1}$ for a simplified modified Guo surface. Section III.A and Figure 1 document this case. The zero-energy convention uses the minima as the potential zero. The same surface has a $3497\,\mathrm{cm}^{-1}$ saddle. Using the saddle instead of the along-path peak would change the width convention. [2020 paper](https://doi.org/10.1063/1.5145278)
- Lawrence, Dušek and Richardson show H and D paths on a different, modern surface in mass-weighted coordinates. They also report a separate fluctuation prefactor and splitting calculation. [Figure 4 and Table II](https://arxiv.org/pdf/2304.10963) put the path peak above the 1411 cm⁻¹ saddle and report 19.25 cm⁻¹ for the H splitting by ring-polymer instanton theory, 22.1 cm⁻¹ after perturbative correction. The paths are in Å√u. Neither a proton displacement nor the modified Guo prefactor follows from these results. [2023 paper](https://doi.org/10.1063/5.0155579)
- The [1999 ground-state spectroscopy](https://doi.org/10.1063/1.478296) reports 647046.208 ± 0.019 MHz from 43 Q-branch transitions. Dividing by 29979.2458 MHz per cm⁻¹ gives 21.58313829 ± 0.00000063 cm⁻¹. This supplies the independent comparison. No barrier fitted to these lines enters the model.
- **Source discrepancy.** The [2025 abstract](https://doi.org/10.1063/5.0278646), also indexed in [PubMed 40838681](https://pubmed.ncbi.nlm.nih.gov/40838681/), gives 647046.1640(40) MHz and 21.583208818(133) cm⁻¹ for the same splitting. The printed frequency converts to 21.583136825 cm⁻¹. The difference exceeds the quoted uncertainty. Do not use the two printed values interchangeably or infer a correction without author confirmation.

The source search compares the full-dimensional surface and paths, the simplified model and the spectroscopic measurements. It establishes no common constant-mass physical coordinate with turning points at the selected state and a joint uncertainty model for the barrier and path. The modified Guo numbers use the source transcription above. The publisher PDF for that study was unavailable for a second extraction. The spectroscopy values can be checked directly in the respective publisher abstracts.

## Paired comparison

Use $\Delta=hc(100\,\mathrm{m}^{-1})\,4756$ and $I/\hbar=8.11$. Use the catalog reference proton mass of $1.67262192369\times10^{-27}\,\mathrm{kg}$. Then $L_{\mathrm{eff}}=I/\sqrt{2m_p\Delta}=48.11\,\mathrm{pm}$. This is an action-equivalent reference length. Its value depends on the specified mass and peak convention, while the original instanton action already incorporates collective motion.

Replacing it with $a_0\approx52.92\,\mathrm{pm}$ changes the exponent $2I/\hbar$ from 16.22 to 17.84. Both equivalent rectangular descriptions pass the encoded opacity guard at ten. Their exponential transmission factors have a Bohr-to-baseline ratio of about 0.198. This comparison holds the height and reference mass fixed and reports no kinetic rate.

The four supplied sensitivity points cross the endpoints of ±0.005 in the printed $I/\hbar$ ratio and ±0.5 cm⁻¹ in the printed peak. These limits assume rounding to the displayed precision. They do not describe a sampling distribution or uncertainty in the potential, path, or coordinate. Every point passes the guard in both arms, with transmission ratios from 0.1955 to 0.1998.

## Splitting sensitivity at a common prefactor

Use the leading instanton form Δν̃ = A exp(−I/ℏ) in cm⁻¹
([Lawrence et al., Eq. 41b](https://arxiv.org/pdf/2304.10963)).
A splitting involves an amplitude, so its ratio is the **square root** of
the exponential transmission ratio. Extract the effective prefactor only
from the simplified model prediction A = 50.7 exp(8.11) cm⁻¹. The independent
spectroscopic value does not enter A. Holding A fixed isolates the action
change, without recomputing the path or its fluctuation determinant.

| Width convention | 2I/ℏ | Opacity guard | Splitting (cm⁻¹) | Model minus observation (cm⁻¹) |
|---|---:|---|---:|---:|
| Action-equivalent | 16.22 | admitted | 50.7 | +29.12 |
| Bohr radius | 17.84 | admitted | 22.54 | +0.96 |

The first value is reproduced by construction. The second is a sensitivity
calculation. The smaller difference cannot validate the substitution. The
hypothetical changed path could also change the prefactor, and there is no
independent error budget for it. The baseline width varies as 1/√Δ at fixed
action and reference mass. A common peak perturbation therefore cancels in
its exponent while moving the Bohr arm. Varying height and baseline width
independently would invent uncertainty. The spectroscopy error describes
only the observation. No significance or kinetic rate follows.

## Reproduce

Run from the repository root.

```sh
bun run build
node tools/bohr-width-review.mjs docs/research/bohr-width-validation/malonaldehyde-input.json
```

The tool runs the existing catalog guard for each arm, suppresses comparisons where either arm is refused, and distinguishes dimensionless transmission factors from rates. The [plan](../../planning/bohr-width-validation.md) defines the evidence and tabulated-profile input contracts.

For a transmission case the optional `splitting` input specifies a positive
`prefactorCmInverse`, `observedCmInverse` and `quotedErrorCmInverse`.
The tool reports nominal signed differences only if both arms pass. If a
single arm fails the opacity guard the pair has no splitting comparison.
`sampleBasis: "rounding"` marks the supplied joint points as rounding
sensitivity, separate from the spectroscopic uncertainty.
