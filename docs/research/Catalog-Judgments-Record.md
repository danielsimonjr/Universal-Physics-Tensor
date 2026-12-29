# Catalog judgments and scientific review

This [review for #914](https://github.com/danielsimonjr/Universal-Physics-Tensor/issues/914)
compares the [questions in CONTRIBUTING](../../CONTRIBUTING.md) with primary
sources and the [catalog](../../data/bridge-catalog.json). It is an AI review,
without independent human physicist approval. A proposed interpretation here
does not grant membership, novelty, empirical evidence or formal coverage.

## Recorded decisions and scope

The [inventory of 2026-11-16](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/bd53650cb40859d7e587a350eaeb8f3548f7b05a/docs/research/Catalog-Judgments-Record.md)
examined commit `2fa530ab`. It preserves the search terms, quotes and historical
line references. The [assignment of 2026-10-01](https://github.com/danielsimonjr/Universal-Physics-Tensor/pull/244)
concerned recording judgments. The [earlier specification](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/bd53650cb40859d7e587a350eaeb8f3548f7b05a/docs/specification/Part-II.md)
records the BE-23 and BE-31 formal-reference check of 2026-10-01 against
PhysJS `2e09357f9674bc60b60b378155a1623c27dc7b04`. The
[corresponding catalog snapshot](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/bd53650cb40859d7e587a350eaeb8f3548f7b05a/data/bridge-catalog.json)
preserves the earlier coefficient conventions and model interpretations.
These are the prior decisions relevant here.

- The [adjudication table](../archive/architecture/v0.8.0-catalog-adjudication.md)
  accepts BE-42 as a mass-to-temperature bridge, upholds rejection of
  BE-28/29/32/35/40 and leaves BE-44/46/50 contested. In particular,
  [Jarzynski (1997)](https://doi.org/10.1103/PhysRevLett.78.2690) relates
  nonequilibrium work statistics to an equilibrium free energy. That distinction
  is real but was outside the classification axes. The reconsideration of
  BE-29 has a recorded outcome. The [Jensen consequence](../../lean/Jarzynski.lean)
  does not by itself establish the equality.
- The [physics audit](../archive/architecture/BRIDGE-PHYSICS-AUDIT-v2.md)
  treated the BE-22 and BE-31 regime tuples as marginal. It proposed a
  classical endpoint for BE-31. The adjudication of unknown tuples did not
  decide either rename. An [archived response on BE-23](../archive/architecture/bridge-audit/responses/entry-23-adam.txt)
  already distinguished phenomenology from an SYK derivation. The historical
  inventory found no separate Hartnoll comparison.
- The [first](v0.10.0-novel-candidates.md) and
  [expanded](v0.11.0-novel-candidates.md) candidate lists record machine
  proposals. Neither contains the requested human verdict lines. Calling the
  radius route “clean” refers to avoiding a name collision. The
  [composition audit, C8](../archive/audit/2026-10-09-codebase-audit-9.0.0.md)
  separately retracts an unreachable alias rule. The
  [orphan-connector decisions](orphan-connector-adjudication.md) address
  distinct proposals, including pairs that share units but lack a physical map.

[Catalog membership](../../src/bridges/membership.ts) interprets the tuple
with a [rejection overlay](../../src/bridges/rejected.ts). The
[graph comparison](../../src/composition/quantity.ts) instead examines
recorded endpoint attributes. A proposed regime in a title, or the occurrence
of ℏ, is insufficient to identify two physical endpoints. The
[membership controls](../../tests/bridges/membership.test.ts) preserve the
distinction between unadjudicated and rejected.

## Contested interpretations

### BE-44 — soft charge and radiation

[Hawking, Perry and Strominger (2016)](https://arxiv.org/abs/1601.00921)
motivate the information question through soft degrees of freedom. Their
[charge construction, Eqs. 2.14–2.17](https://arxiv.org/pdf/1611.09175)
separates angularly weighted flux and a term linear in derivatives of the
Bondi news. The supertranslation parameter f is a scalar on the sphere.
A vector Y belongs to a different generator. Specifying which symmetry,
matching data and charge are meant matters.

The catalog notes describe a scalar reduction ∫n(u)² du. The graph has no
BE-44 relation. The square is insensitive to replacing n by −n, whereas
a nonzero linear soft contribution changes sign. A positive norm can
describe radiation even if the integrated signed news vanishes. It loses
angular information too. Conservation laws could constrain outgoing states,
but these scalar data cannot distinguish the corresponding charge sectors
or demonstrate information recovery. **Leave unadjudicated.** A stronger
claim needs the charge functional with its boundary data and a demonstrable
map to a distinguishable information observable.

### BE-46 — observer selection

[Vilenkin (1995), Eq. 1](https://arxiv.org/pdf/gr-qc/9406010) explicitly
multiplies nucleation weight by a population factor and normalizes.
[De Simone et al. (2008)](https://arxiv.org/abs/0805.2173) predict a
distribution using a specified cutoff and structure-formation conditions.
This supports a possible link from ensemble dynamics to observations, conditional
on both a measure and an observer model.

The catalog's functional expression leaves the weight open. The executable
`be-46` uses A exp(−α/Λ). For fixed A, α > 0 this tends to A at large positive
Λ. Its integral over an unbounded positive axis with flat measure diverges.
A finite range or another prior can change that result. Neither the
normalization nor an observer count follows from the exponential. Varying
the selection rule at fixed underlying dynamics changes the observational
distribution. **Leave unadjudicated.** A proposed bridge would need a specified
ensemble, regulator, reference class and normalized prediction for a named
observation. The regime axis for observer selection is itself disputed.

### BE-50 — time symmetry and the absorber

[Wheeler and Feynman (1945)](https://doi.org/10.1103/RevModPhys.17.157)
and their [direct-action formulation (1949)](https://doi.org/10.1103/RevModPhys.21.425)
motivate the counterargument that the response of a macroscopic absorber
can select retarded radiation from symmetric microscopic interactions.
The executable `be-50` and [Lean statement](../../lean/TimeSymmetric.lean)
concern the half-sum. The older notes discuss a different diagnostic,
(r − a)/(r + a). For r = 1 and a = −1 the half-sum exists and the diagnostic
is undefined. Swapping r and a preserves the half-sum and reverses the sign
of a defined diagnostic. Neither calculation selects a time direction.

**Leave unadjudicated.** A claim about an irreversible arrow requires an
absorber response, boundary conditions and an observable such as the sign
of energy flow under time reversal. The scalar relation establishes no such
result, and a classical argument alone does not supply a quantum field theory.

## Curvature and regime labels

**BE-22.** [Kitaev and Preskill (2006), Eqs. 1–2](https://arxiv.org/pdf/hep-th/0510092)
give S = αL − γ + … and γ = log D for a large smooth region in a gapped
two-dimensional topological phase. The graph retains the leading terms.
[Ryu and Takayanagi (2006)](https://arxiv.org/abs/hep-th/0603001)
provide a genuine route between entanglement and bulk geometry in a different
setting. The resemblance of the boundary terms motivates the holographic
tuple. A topologically ordered lattice system can have γ = log 2 without
an assigned gravitational dual. BE-22 specifies no bulk extremal surface,
boundary theory dictionary or gravitational coupling. Treat
`quantum → holography` as a research framing only. There is insufficient
evidence for a holographic identification from the entropy law alone.

**BE-31.** The graph maps counts of causal intervals to a local curvature
estimator. Classical Lorentzian geometries need not be cosmological.
The continuum endpoint is therefore better described as classical geometry.
A discrete order by itself also does not specify quantum dynamics.
A quantum-gravity interpretation is plausible as a proposal about the
underlying spacetime. The narrower mathematical result does not justify
changing the recorded `quantum → cosmological` tuple mechanically.
Neither tuple was changed by this review.

The scalar normalization is separately decidable. Let D = 1 − N₀ + 9N₁ −
16N₂ + 8N₃, where Nₖ counts past intervals with k interior elements.
[Benincasa and Dowker (2010), Eq. 2 and p. 3](https://arxiv.org/pdf/1001.2725)
give B(1) = −4D/(√6 ℓ²) and use the constant field −2 for curvature.
The continuum operator is □ − R/2 under the stated assumptions. Thus the
**Ricci estimator is B(−2) = 8D/(√6 ℓ²)**. [Dowker and Glaser (2013),
Eqs. 2 and 40–41](https://arxiv.org/pdf/1305.2588) independently distinguish
the scalar estimator from the action coefficient.

[Surya (2019), Eqs. 32–35](https://arxiv.org/pdf/1903.11544#page=37) calls
4D/√6 the dimensionless discrete curvature in an action sum. Eq. 32 gives
−R/2 for the continuum action of B on unity, with density normalization.
Using that summand divided by ℓ² as the graph's `ricci-scalar` would yield
half the intended value. The [chain control](../../tests/review/round3-owner-decisions.test.ts)
uses one link and one two-step predecessor so D = 9. The single-link case
D = 0 cannot discriminate the two factors. The catalog equates ℓ to its
Planck-length input. The physical interpretation of that assumption and
the continuum limit of noisy individual samples remain outside this check.

## Transport and scrambling

**BE-23.** [Hartnoll (2015), Eqs. 12–14](https://arxiv.org/pdf/1405.3651)
argues for a diffusion bound in incoherent metals. Assuming approximate
saturation, weak thermoelectric mixing and weak temperature dependence of
the susceptibility and velocity scale yields linear resistivity. Matching
it to Drude transport gives an effective time of order ℏ/(k_B T). The
paper explicitly cautions against treating this as a quasiparticle lifetime.
It does not derive a universal slope k_B/(ℏ n) in SI resistivity units.

[Legros et al. (2019), p. 4](https://arxiv.org/pdf/1805.02512#page=4)
give the direct route to the graph equation. Assume additive residual
resistivity, a single effective m*/n and an inelastic transport rate
α k_B T/ℏ. The slope is α m* k_B/(n e² ℏ). Doubling m* at fixed n and α
doubles the slope without changing the inferred time. The comparison with
[material-specific slopes](phase3-dataset-verification.md#transport-coefficients-for-be-23)
tests this interpretation separately from the source review.

[The SYK model](https://arxiv.org/abs/1604.07818) supplies a strongly
interacting example with an interesting scrambling rate. The
[chaos bound](https://arxiv.org/abs/1503.01409) concerns a growth exponent,
not the transport time. Spatially extended charged models could motivate
a connection. A quantum-mechanical model of Majorana fermions alone lacks
the spatial electric current and transport calculation needed to make it.
Keep α free and the duality speculative. The phenomenological form is
defensible conditional on the Drude assumptions.

## Quantity identifications and prior alias decisions

The [composition implementation](../../src/composition/compose.ts) has two
different decisions to make. `QUANTITY_IDENTIFICATIONS` maps an output to an
input with a different name. `SOURCE_ALIAS_DISPOSITIONS` addresses duplicate
external inputs after a junction has been found. An accepted name does not
supply a physical state or convert units. The following assessment covers
the directed identifications encountered in this review.

| Identification | Defensible use | Counterexample or required limitation |
|---|---|---|
| `hawking-temperature` → `temperature` | [Hawking (1975)](https://doi.org/10.1007/BF02345020) gives a thermodynamic temperature referenced to infinity. This is a valid temperature input when the receiving law uses the same frame and an appropriate thermal state. | A stationary local bath in gravitational equilibrium obeys [Tolman’s redshift law](https://doi.org/10.1103/PhysRev.35.904). For Schwarzschild radius rₛ and r > rₛ, T_local = T∞/√(1 − rₛ/r). At 2rₛ the ratio is √2. Outgoing radiation filtered by scattering need not thermalize a sample. Erasure at a horizon cannot be inferred by setting a local bath temperature to T∞. |
| `unruh-temperature` → `temperature` | [Unruh (1976)](https://doi.org/10.1103/PhysRevD.14.870) motivates the thermal response of a uniformly accelerated detector in Minkowski vacuum, in its proper time. | An inertial observer in the same vacuum need not see a thermal gas. Finite switching or changing acceleration requires an explicit response calculation. This map cannot identify two physical reservoirs. |
| `thermal-de-broglie-wavelength` → `thermal-wavelength` | The [canonical entry](../../src/canonical/entries/dimensional-classics.ts) and BE-12 refer to the nonrelativistic ideal-gas scale. Integrating exp(−p²/(2m k_B T)) with phase-space measure d³p/h³ gives λ⁻³, λ = h/√(2πm k_B T) = √(2πℏ²/(m k_B T)). | The canonical entry specifies a proportionality. A name match cannot establish a numerical coefficient. The same particle mass, temperature and normalization must be supplied. A bath-dependent decoherence length or an individual particle's h/p need not equal λ. |

The [canonical map](bridges-vs-canonical-map.md) records the wavelength
identification. The [connector review](orphan-connector-adjudication.md)
keeps CI-1 through CI-7 separate. Quench domain size and equilibrium
correlation length describe different protocols. A proton tunneling mass
and a band mass belong to different Hamiltonians. Dephasing and mutation
count different events. Neither boundary nor wormhole entanglement entropy
is generally the thermodynamic entropy of a black hole without a state
and surface dictionary. A hopping prefactor need not equal the Debye cutoff,
even after converting angular to cyclic frequency. Equating a measured
gravitational wave speed with c would erase the test of their difference.
These are reasons to retain the distinctions, not a proof that no more
specific models can connect the quantities.

The source-alias registry contains no standing resolution for the mass
collision. The older ST-2 interpretation can reasonably use one lens mass
for its radius and deflection. However, `law-schwarzschild-radius>>be-51`
has no junction. BE-51 consumes mass and impact parameter. Its inputs do
not include the radius. The code throws `CompositionJunctionError` before
checking duplicate sources. An alternative expression using the radius
would need a distinct physical and algebraic review. The
[composition tests](../../tests/composition/compose.test.ts) check that
registered dispositions can reach the gate.

## Candidate pairs and independent checks

For the two cited candidate lists, replay `composeEdges` on the
[catalog graph](../../src/composition/catalog-graph.ts) with no injected
identifications or aliases. Use each of `be-42` and `be-42-via-rs` as the
first operand and each row below as the second. The first route uses mass M.
The second uses rₛ. Substituting rₛ = 2GM/c² gives the same
T_H = ℏc/(4πk_B rₛ). These are alternative parameterizations of one
temperature. They supply no independent validation of one another.

| Second operand | From M | From rₛ | Scientific assessment |
|---|---|---|---|
| `be-12` | Refused, `CompositionAliasError` for mass | Defined | Conditional ideal-gas identity λ² = 8π²ℏ rₛ/(mc) for a separate particle of mass m. Requires k_B T ≪ mc² and a suitable bath. It is not a prediction of the wavelength spectrum of Hawking photons. |
| `be-23` | Defined | Defined | A conditional Drude substitution gives an increment proportional to 1/M for fixed material parameters. No graph input specifies thermalization, a normal-state temperature window or a coupling from a black hole to the charge carriers. The transport papers above do not establish this link. |
| `be-27` | Defined | Defined | The expression reduces to T_H + Σ_active/k_B. At zero activity it returns the input. [Cugliandolo, Kurchan and Peliti (1997)](https://doi.org/10.1103/PhysRevE.55.3898) motivate effective temperatures through response and correlations. A free noise energy without an observable and time scale supplies no identified active system. |
| `be-33` | Defined | Defined | Given the [quantum-critical scaling assumption](https://doi.org/10.1103/PhysRevB.48.7183), ξ = ξ_ref (T_H/T_ref)^(−1/z) scales as M^(1/z). A finite detuning or finite sample size can cut off this growth. Neither critical tuning nor an interacting sample follows from the radiation temperature. |

Each defined route retained the graph's `highly-speculative` classification.
The assessments are conditional substitutions. None of the cited component
papers establishes the coupled experiment, and this targeted review is not
a literature-wide novelty search.

**Mass collision control.** For `be-42>>be-12`, compare two caller-supplied
alias options without registering either. Set M = 10¹¹ kg and 4 × 10¹¹ kg.
With `renameSecond: 'particle-mass'` at m = 1.67262192369 × 10⁻²⁷ kg,
[evaluating the edge](../../src/composition/edge.ts) gives 1.57044 × 10⁻¹⁵ m
and 3.14088 × 10⁻¹⁵ m. The radius route gives the same two values.
With `shared`, both give 2.03105 × 10⁻³⁴ m because M cancels and the result
is 4π√(ℏG/c³). This is an algebraic sensitivity control, not evidence that
the object acts as its own gas particle. A separate mass is essential for
the suggested interpretation. Keep the default refusal.
