# Documentation archive

Use the [documentation guide](../README.md) for the supported interfaces and
[the issue index](../../ACTIVE.md#tracked-follow-ups) for the questions behind the reviews.
A plan describes its original scope. A checked task can record a negative finding.

| Material | What it preserves |
|---|---|
| [Engineering work](engineering.md) and [task ledger](todo.md) | Completed tasks, controls, retractions and owner decisions |
| [Planning records](planning/) | Earlier requirements, implementation plans, design trade-offs and review notes |
| [Integration plans](plans/) | Lean migration, MathTS units and the embedding experiment |
| [Implementation briefs](superpowers/specs/) and [plans](superpowers/plans/) | Proposed interfaces, alternatives and acceptance tests |
| [Specification revisions](specification/CHANGELOG.md) | Original corrections, superseded formulas and earlier proof references |
| [Architecture reviews](architecture/README.md) | Adjudications, code reviews and the data used to check them |
| [CLI and codebase audits](audit/README.md) | Original reports, transcript, manifest and downloadable evidence bundle |

Keep dates, versions, commit references and measurements with the evidence they identify.
Reproduce the original observations with the inputs named in each report.

## Following a research decision

Start with the question in the plan, then check the assumptions and controls in the
linked study. Use the original report when reproducing a measurement.

| Question | Evidence and limits |
|---|---|
| Which erasures enter the reported mean heat? | [BE-16 conditioning and cycle duration](../research/phase3-dataset-verification.md#reset-heat-for-be-16) |
| How do transport measurements become scattering rates? | [BE-23 table and model assumptions](../research/phase3-dataset-verification.md#transport-coefficients-for-be-23) |
| Do the galaxies used for evaluation also calibrate the model? | [BE-38 sample overlap](../research/phase3-dataset-verification.md#sparc-overlap-for-be-38) |
| What can a measured tunnelling splitting tell us about a barrier width? | [BE-26 paired calculation](../research/bohr-width-validation/README.md#splitting-sensitivity-at-a-common-prefactor) |
| Which catalog interpretations remain disputed? | [Sources and counterarguments](../research/Catalog-Judgments-Record.md#contested-interpretations) |
| What must the Lean statements assume? | [Physical premises](../planning/Unproven-Bridges-Lean-Feasibility.md#physical-assumptions-behind-the-component-proofs) and [derivation requirements](../planning/Unproven-Bridges-Lean-Feasibility.md#four-feasibility-findings-for-independent-derivations) |
| Where do the poster entries and oscillator checks come from? | [Blueprint source mapping](../planning/Atlas-Phase-3-Design.md#poster-source-and-fidelity) and [pilot design](../planning/Atlas-Phase-0-Design.md) |
