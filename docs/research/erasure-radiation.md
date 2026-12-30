# Does resetting a bit emit one photon?

**No photon count follows from the Landauer bound.** An ideal contact bath
can receive all the heat. Even specifying the energy of a radiation pulse
leaves its photon count undetermined unless its frequencies are constrained.
This answers the universal implication in [#932](https://github.com/danielsimonjr/Universal-Physics-Tensor/issues/932).
The [PE-1 adjudication](proposed-equations-adjudication.md) stands. Whether a
particular device emits single photons requires a model and measurements of
that device.

## What the reset fixes

Take a symmetric bit, initially unbiased and independent of a thermal
reservoir at $T>0$. Reset it to a specified state with certainty. Return
the memory Hamiltonian to its initial form. Heat is positive into the
reservoir. The entropy reduction is $k_B\ln 2$ and the ideal reversible
heat scale is $Q_*=k_BT\ln 2$.

[Landauer (1961)](https://doi.org/10.1147/rd.53.0183) gives the dissipation
principle. [Reeb and Wolf, Theorem 3, Eqs. 21–23](https://arxiv.org/pdf/1306.4352)
make the role of the average explicit. For an initially uncorrelated system
and Gibbs reservoir undergoing a joint unitary, in dimensionless entropy units,

$$
\frac{\langle Q\rangle}{k_B T}
=\Delta S_{\rm erased}+I(S':R')+D(\rho'_R\|\rho_R).
$$

The two correction terms are nonnegative. Their Corollary 4 rules out
exact saturation with nonzero entropy reduction under the finite-dimensional
hypotheses. The reversible model below uses an ideal thermostat. The bound
alone prescribes neither a heat value on every trial nor a radiation field.

## A reset through thermal contact

[Sagawa (2014), Fig. 2a and Eq. 39, pp. 13–14](https://arxiv.org/pdf/1311.1886#page=13)
uses a particle equally likely to occupy either half of a box. Remove the
partition without work and compress isothermally and quasistatically from the
right to the midpoint. Both initial logical states end in the left half.
Here $V$ denotes the **half** volume. The ideal gas has pressure $k_BT/v$
at volume $v$. Its mean internal energy is unchanged. The first law then gives

$$
Q_{\rm contact}=W_{\rm on}
=-\int_{2V}^{V}\frac{k_BT}{v}\,dv=k_BT\ln 2.
$$

Take the thermostat to exchange energy by mechanical contact and leave the
electromagnetic field uncoupled. This is a choice of coupling in the model.
The work integral does not establish that a laboratory apparatus has zero
radiative leakage. With this contact heat, an additional outgoing mode of
positive frequency and no incoming energy would raise the total above $Q_*$
whenever a nonzero photon count has positive probability. The zero-count
distribution satisfies the energy budget exactly. A [colloidal reset
measurement](phase3-dataset-verification.md#reset-heat-for-be-16) concerns
heat and supplies no photon-count record.

## What a radiation measurement would need

For an initially empty mode, the [Planck–Einstein relation](https://doi.org/10.1002/andp.19053220607)
gives excitation energy $Nh\nu$ for $N$ photons of ordinary frequency
$\nu$ in Hz. Zero-point energy cancels in the difference. Set
$\nu_*=Q_*/h$. At 300 K, $Q_*=2.870978885\times10^{-21}$ J and
$\nu_*=4.332853139$ THz. The following ideal outgoing states have the same
mean energy.

| Outgoing state | Energy per trial | Mean photon count | Probability of one photon |
|---|---|---:|---:|
| One photon at $\nu_*$ | $Q_*$ | 1 | 1 |
| Two photons at $\nu_*/2$ | $Q_*$ | 2 | 0 |
| Equal mixture of vacuum and two photons at $\nu_*$ | $0$ or $2Q_*$ | 1 | 0 |

These states test the inference from energy. They provide no mechanism for
carrying the erased entropy and make no claim of implementing a reversible
reset. For a field restricted to $\nu_*$, if the entire **event** energy
$Q_*$ is known to exit in that field, $Nh\nu_*=Q_*$ is equivalent to
$N=1$. A mean-energy measurement at that same frequency fixes only
$\mathbb E[N]$. A finite count distribution satisfies $N=1$ on its support
exactly when $\mathbb E[(N-1)^2]=0$. For the mixture above this statistic
is one. An experiment would need photon-number resolution per reset,
calibrated collection efficiency, background and absorption controls, and a
separate accounting of heat in other channels. A detector click alone cannot
establish those conditions.

## Proof and independent checks

The declarations in [Landauer.lean](../../lean/Landauer.lean) separate the
thermodynamic model from the count inference.

| Declaration | Scope |
|---|---|
| `compression_heat` | Integrates the stated pressure law for $V>0$. The equation of state and the isothermal first-law interpretation are physical inputs. |
| `contact_excludes_emission` | Characterizes zero emission on the support of nonnegative weights when contact heat fills the mean budget. |
| `single_mode_count` | Proves the event-level equivalence for a matched mode. |
| `photon_count_counterexample` | Constructs the three radiation energies at every positive temperature. |
| `count_second_moment` | Proves the count criterion for a finite ensemble. Physical probabilities sum to one. The zero condition itself needs only nonnegative weights. |

The [numerical controls](../../tests/formal/erasure-radiation.test.ts)
integrate the pressure by midpoint quadrature, compare the result with BE-16
at several temperatures and change the volume ratio to four. They evaluate
the photon energies independently through the canonical equation. Treating
mean count one as a single-photon event fails the vacuum/pair control.
