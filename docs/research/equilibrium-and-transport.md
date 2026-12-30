# Thermal voltage noise and electronic heat transport

[BE-58](https://github.com/danielsimonjr/Universal-Physics-Tensor/issues/930)
and [BE-61](https://github.com/danielsimonjr/Universal-Physics-Tensor/issues/931)
use different equilibrium assumptions. The first links fluctuations to the
dissipative response of a port. The second compares two currents in a common
electronic channel. The [component proofs](../planning/Unproven-Bridges-Lean-Feasibility.md#physical-assumptions-behind-the-component-proofs)
identify the catalog statements to which these models apply.

## BE-58 and the sign of the frequency

**A Gibbs transition fixes both line areas.** A finite set of isolated
transitions does not establish a continuum with a nonzero DC resistance.

Use the Fourier transform with kernel $e^{+i\nu t}$, where $\nu$ is an
angular frequency in rad/s. The inverse transform uses $d\nu/(2\pi)$.
For the ordered correlation $C(t)=\langle\Phi(t)\Phi(0)\rangle$, a term
$X e^{-i\omega t}$ therefore has mass $X$ at positive $\omega$.
Its spectral distribution in the transform is $2\pi X\delta(\nu-\omega)$.
The state is stationary. The flux $\Phi$ is Hermitian. A weak current
perturbs the Hamiltonian by $-I(t)\Phi$, and the measured voltage is
$V=\dot\Phi$.

### Which assumptions produce the asymmetry?

In an energy eigenbasis, the Gibbs trace assigns the term
$p_j|\Phi_{jk}|^2 e^{i(E_j-E_k)t/\hbar}$ to the ordered pair $j,k$,
where $p_j=e^{-E_j/(k_BT)}/Z$. Hermiticity gives equal matrix-element
moduli for a transition and its reverse. Group the pairs by positive gap
$E_k-E_j=\hbar\omega$. Let $X$ be the sum of the lower-level weights
times the squared moduli, and $Y$ the sum with the upper-level weights.
The nonzero-frequency part of this group is

$$
C_\omega(t)=X e^{-i\omega t}+Y e^{i\omega t},
\qquad X=e^{\hbar\omega/(k_BT)}Y.
$$

In [JohnsonNyquist.lean](../../lean/JohnsonNyquist.lean), `fluxMass` starts
at this energy-basis expansion. It accepts the same $Z>0$ and matrix-element
moduli in both directions. `gibbs_balance` derives the ratio in product
form, including degenerate gaps and uncoupled pairs. Deriving quantum
dynamics from an arbitrary Hamiltonian is outside this calculation.

The response law is [Kubo (1957)](https://doi.org/10.1143/JPSJ.12.570).
For the chosen **negative** interaction, the causal kernel at positive time
is $i[C_\omega(t)-C_\omega(-t)]/\hbar$. This sign reverses the convention
for the **positive** interaction in [Clerk et al. (2010), Eqs. 2.9 and
2.14](https://arxiv.org/pdf/0810.4729#page=8). Consequently the retarded
kernel is $2(X-Y)\sin(\omega t)/\hbar$. The response vanishes before
the perturbation.

### How does the line acquire its normalization?

For an adiabatic regulator $\eta>0$, multiply the kernel by $e^{-\eta t}$
and integrate against $\sin(\nu t)$ from zero. `causal_transform` removes
the time cutoff first. It uses the [damped cosine transform](../../lean/AcDrude.lean)
to give the imaginary susceptibility

$$
\operatorname{Im}\chi_\eta(\nu)=\frac{X-Y}{\hbar}
\left[\frac{\eta}{\eta^2+(\nu-\omega)^2}
      -\frac{\eta}{\eta^2+(\nu+\omega)^2}\right].
$$

A Lorentzian centered at $c$ integrates to half a unit in the inverse
Fourier measure. More precisely, inserting a bounded continuous probe $F$,
changing variables to $x=(\nu-c)/\eta$ and sending $\eta\downarrow0$
gives $F(c)/2$ by dominated convergence (`profile_limit`, `line_area`).
The impedance is $Z_{\rm port}=-i\nu\chi$, so
$\operatorname{Re}Z_{\rm port}=\nu\operatorname{Im}\chi$.
For continuous probes with bounded $\nu F(\nu)$, `impedance_limit`
therefore gives equal masses at the two frequencies,

$$
R_\omega=\frac{\omega(X-Y)}{2\hbar}.
$$

Each mass has units of ohms times Hz. Voltage differentiation at the two
times contributes $\omega^2$ to the ordered flux masses, yielding
$a=\omega^2X$ and $b=\omega^2Y$. Hence $a-b=2\hbar\omega R_\omega$.
Combining this result with the Gibbs ratio, `gibbs_emission` gives

$$
2b=\frac{4R_\omega\hbar\omega}{e^{\hbar\omega/(k_BT)}-1}.
$$

The one-sided emitted mass is $2b$. The one-sided symmetrized mass is
$a+b$, larger by the zero-point term $2R_\omega\hbar\omega$.
`order_control` shows that exchanging the two orders would make the
dissipative mass negative whenever at least one transition couples.
Compare [Clerk et al., Eqs. 2.1, 2.7 and D36–D41](https://arxiv.org/pdf/0810.4729).

**Continuum assumption.** For a distribution of transition strengths
absolutely continuous in ordinary $f=\omega/(2\pi)$, apply the same
relations to the weights per Hz. In that description the impedance
density $R(\omega)$ has units of ohms. A voltage density per rad/s is
the per-Hz density divided by $2\pi$. `ohmic_limit` assumes
$R(\omega)\to R_0$ from above in frequency and derives the classical
one-sided thermal density $4k_BTR_0$. This requires neither white noise
at all frequencies nor a detector that registers vacuum fluctuations.
The continuum and its DC behavior must be justified for the port in use.

## BE-61 and the open-circuit constraint

**A common regular elastic channel gives the Sommerfeld Lorenz number.**
At a sharp band edge the first moment survives and the coefficient can be
strictly smaller.

Use the principal-axis relaxation-time approximation in zero magnetic field
with signed carrier charge $e\ne0$, $k_B>0$ and $T>0$.
[Sommerfeld (1928)](https://doi.org/10.1007/BF01391052) supplies the
degenerate free-electron setting. [Madsen, Carrete and Verstraete (2018),
§2.2, Eqs. 8–12](https://arxiv.org/pdf/1712.07946#page=2)
give the transport distribution, generalized moments and currents.
The convention below uses $\kappa_e=-J_Q/\nabla T$ at zero charge current.

### Why do both currents see the same channel?

Write $x=(\epsilon-\mu)/(k_BT)$ and $w(x)=e^x/(1+e^x)^2$.
The equilibrium occupation $f=(1+e^x)^{-1}$ has $df/dx=-w$.
For electrochemical field $E$, temperature gradient $G$, velocity $v$
and elastic lifetime $\tau>0$, take the steady linearized shell equation

$$
v\frac{-w(x)}{k_BT}(eE-k_BxG)=-\frac{\delta f}{\tau}.
$$

This is the physical collision approximation. In particular, the relaxation
time acts on the same distribution perturbation for both currents.
Multiplying by the density of states $D$, velocity and energy Jacobian
$k_BT$ yields particle flux per unit $x$ equal to
$Dv^2\tau w(x)(eE-k_BxG)$. Sum over the states at fixed energy to obtain
the profile $\Sigma(\epsilon)$ of $Dv^2\tau$. Use zero outside the band.
[Sommerfeld.lean](../../lean/Sommerfeld.lean) proves the derivative and
the shell identity in `occupation_derivative` and `relaxation_flux`.

The charge weight is $e$ and the heat weight is the energy above the
chemical potential, $k_BTx$. With

$$
m_j(T)=\int_{\mathbb R}\Sigma(\mu+k_BTx)x^j w(x)\,dx,
$$

`elastic_currents` integrates both fluxes and reproduces the
[Kelvin current convention](../../lean/KelvinRelation.lean),

$$
J_e=e^2m_0 E-e k_Bm_1 G,\qquad
J_Q=e k_B Tm_1 E-k_B^2 Tm_2 G.
$$

For $G=1$, the field $E=k_Bm_1/(em_0)$ makes $J_e=0$.
The conductivity comes from $J_e$ at unit field with $G=0$.
Using $E=0$ for the thermal experiment would omit the thermoelectric subtraction.

### Which limits are justified?

`ElasticChannel` requires a fixed bounded measurable nonnegative profile,
continuous at the fixed chemical potential with $A=\Sigma(\mu)>0$.
A sharp band boundary away from $\mu$ is allowed. The bound excludes some
unbounded dispersions even if a different majorant would suffice.

- `window_unit` integrates the derivative of $1-f$ to one.
- `skew_zero` uses $|x|\le 1+x^2$ and the integrability of the zeroth and
  second kernels to establish absolute integrability. Reflection then
  gives a vanishing first moment for the unweighted window.
- `moment_limit` bounds the scaled integrand by the profile bound times
  the absolute kernel. Dominated convergence gives the limits $A,0,A\pi^2/3$
  for $m_0,m_1,m_2$, using the full-line `integral_eq`.
- `elastic_lorenz_limit` proves eventual zero current at the compensating
  field and takes the ratio of the two integrated responses,

$$
\frac{\kappa_e}{\sigma T}
 =\left(\frac{k_B}{e}\right)^2
 \left[\frac{m_2}{m_0}-\left(\frac{m_1}{m_0}\right)^2\right]
 \longrightarrow \frac{\pi^2}{3}\left(\frac{k_B}{e}\right)^2.
$$

At a step $\Sigma(\epsilon)=\mathbf{1}_{\epsilon>\mu}$ the moments
are half-line integrals. The zeroth and second are $1/2$ and $\pi^2/6$.
The first is positive, so `threshold_control` proves a strict decrease.
Integration by parts gives $\int_0^\infty xw(x)\,dx=\ln 2$. Thus the
dimensionless ratio becomes $\pi^2/3-4(\ln 2)^2$ even though omitting the
field correction would give $\pi^2/3$. Inelastic collisions, separate
lifetimes, moving thresholds and phonon heat currents need other models.

## Reproduction

The [numerical controls](../../tests/formal/equilibrium-and-transport.test.ts)
Fourier-analyze a three-level trace with a repeated transition frequency.
They also integrate the causal kernel and test the angular measure with
and without its normalization. For the transport calculation they solve
the linear shell equation directly and find the compensating field from
two current evaluations. The sharp step provides a failure case at two
temperatures. These checks introduce no measured material data.

Run `bunx vitest run tests/formal/equilibrium-and-transport.test.ts` and
`lake build lean.JohnsonNyquist lean.Sommerfeld` from the repository root.
See the [verification procedure](../../WORKFLOWS.md#checking-the-verification-pilot)
for the full audit.
