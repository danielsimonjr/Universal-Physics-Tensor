# Research guide

Use the study inputs and source dates to interpret each result. A report describes its own sample. For a different checkout, use the [catalog](../../data/bridge-catalog.json), [confrontation registry](../../src/bridges/confrontations.ts), [proof manifest](../../formal/lean/manifest.json) and [verification procedure](../../WORKFLOWS.md#checking-the-verification-pilot). The [tracking index](../../ACTIVE.md#tracked-follow-ups) separates outstanding work from recorded findings.

## Which claims survive scrutiny?

- [Instrument results, 2026-07-04](pi-instrument-results.md) distinguish falsification, numerical comparisons and hypotheses about missing links. The reviewed identifications yielded no genuine new link. The paper-specific limits matter when comparing measurement precision.
- [Adjudication of proposed equations](proposed-equations-adjudication.md) and [connector assessments, including the 2026-07-04 sample](orphan-connector-adjudication.md) explain the decisions behind that negative result. The [erasure and radiation study](erasure-radiation.md) separates an event-level photon count from the mean energy of a reset and gives a contact-bath counterexample.
- [Precision calibration](discovery-precision-calibration.md) tests threshold sensitivity. [Discovery results](v0.33.0-discovery-hardening-results.md) distinguish candidate generation from supporting evidence.
- [Catalog judgments](Catalog-Judgments-Record.md) preserve disagreements and unanswered questions. [Bridge prioritization](Bridge-Priority-Scorecard.md) explains how to choose a testable claim.
- [Dataset verification, 2026-07-02](phase3-dataset-verification.md) checks the observable, source and uncertainty behind a comparison. The [Bohr-width study](bohr-width-validation/README.md) separates transmission from a kinetic rate.

## What can the mathematics establish?

- [Thermal voltage noise and electronic heat transport](equilibrium-and-transport.md) derive the emitted line weights for BE-58 and the open-circuit Lorenz ratio for BE-61. The controls test frequency order and a sharp band edge.
- [Microscopic bath and connection action](bath-and-torsion.md) identifies the clock behind BE-11 and the spin convention behind BE-17. A retained ancilla and a source with nonzero trace test the restrictions.
- [Dimensional audit](Bridge-Equation-Dimensional-Audit.md) and [derivation benchmark](Dimensional-Derivation-Benchmark.md) distinguish a determined monomial from an unknown coefficient or a dimensional decoy.
- [Canonical expansion audit](canonical-expansion-candidate-audit.md) explains which textbook laws need sums or richer syntax. The [axis measurement, 2026-07-05](rank7-axis-measurement.md) tests whether classifications discriminate candidates.
- [Formal-reference source search, 2026-09-24](phase-4-formalref-scoping.md) records what the inspected libraries supplied. The [verification pilot](../planning/Unproven-Bridges-Lean-Feasibility.md) relates precise statements to physical obligations.
- [Citation spot-check](phase-1-citation-check.md) and its [quote-match output](phase-1-citation-quote-check.out.md) distinguish textual correspondence from physical validity. The [claims](phase-1-citation-claims.json) and [source excerpts](phase-1-source-comments.txt) are the inputs.

## How are equations connected?

- [Composition methods](v0.10.0-Composition-Research-Note.md) and the [smaller](v0.10.0-novel-candidates.md) and [expanded](v0.11.0-novel-candidates.md) graph samples describe the review of candidate chains.
- [Catalog linkage map](Catalog-Linkage-Map.md), [candidate proposals](Linkage-Candidate-Proposals.md) and [bridges versus canonical equations](bridges-vs-canonical-map.md) address different notions of connectivity.
- [Canonical-only control, 2026-06-18](v0.23.0-canonical-only-baseline.md) checks consistency without catalog bridges. The [Jarzynski and Landauer study](BE-29-Landauer-Recovery.md) illustrates how a dimensionless factor changes the interpretation.
- The [isolated bridge analysis](Orphan-Connector-Analysis.md) compares the 2026-06-15 and 2026-07-04 samples. [Atlas link prediction](atlas-link-prediction.md) reports the leave-one-bridge-out experiment, including the stronger text baseline.

## How was the interface evaluated?

- The [oscillator review of 2026-09-24](phase-0-model-persona-review.md) and the [CLI observations](cli-physicist-persona-0.47.1.md) and [retest](cli-physicist-persona-0.47.1-post-fix.md) of 2026-09-26 describe model personas. See the [session guide](../persona-sessions/README.md) for replication.
- The [pre-registration and amendments](atlas-benchmark-preregistration.md) record which conditions were specified before scoring. Read the [generated study results](atlas-study-results.md) with their abstentions and unmet criteria.
- The retrieval analysis includes the [leakage report](criterion3/leakage-report.md), [interim comparison](criterion3/results-interim.md) and [embedding comparison](criterion3/results-embedding.md). Keep exploratory and pre-registered results separate.
