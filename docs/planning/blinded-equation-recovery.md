# Blinded equation recovery

Measure whether UPT's observation-driven search recovers predictive equations that a dimensional baseline misses. A run measures recovery on declared domains. Finite observations cannot establish algebraic identity or physical mechanism.

## Protocol

1. A curator working independently of the engine freezes families before scoring. Group equivalent forms, aliases, inverse forms, approximations that leak the target, and duplicated sources with the same family. Use opaque case and variable IDs. Record exact provenance and generator formulas in a separate curator ledger. Keep that ledger outside the engine and public regression packet until the blind round has closed.
2. Each case supplies SI-compatible units, independent exploratory and challenge observations with declared uncertainties, and a sealed positive or negative designation. Positive cases have a curator-known equation and challenge inputs that discriminate plausible alternatives. Negative cases have no stable equation in the declared search setting, for example a shuffled response or a change in the generating regime. A curator must verify both the designation and discriminating power independently.
3. Use the observation-only probe study entry point. Construct a new study from allowlisted observations and units. Exclude catalog and canonical equations, declared correction families, candidate formulas and family descriptions. The study fits and selects using exploratory rows before it scores its frozen selection on the challenge rows. The separate dimensional baseline uses the first maximal independent subset of inputs to propose one monomial. It can fit one overall scale on the same exploratory rows.
4. Record outcomes independently for each method. A candidate that passes the exploratory criterion and the challenge is a recovery on a positive case and a false positive on a negative case. A candidate that fails the challenge is refuted. A method with no eligible exploratory output abstains. Retain per-case results and report family-weighted rates so a large family cannot dominate the score. An uncaught runner error fails the run. A completed search with no eligible fit abstains.
5. Publish the frozen input hashes and exact commit. Repeat against the same packet in CI to detect regressions. Once results are used for tuning, the packet is a regression set. A new blind round requires fresh untouched families. File reproducible engine or harness defects with the smallest safe reproducer and keep sealed answers out of GitHub issues.

## Evidence and replay

Use the [independently curated synthetic packet review](https://github.com/danielsimonjr/Universal-Physics-Tensor/issues/858)
and the [comparison record](https://github.com/danielsimonjr/Universal-Physics-Tensor/issues/860)
for the scope of those evaluations. A replay of public cases checks regression
behavior. Any new blind score requires separately curated families. Reject answer-bearing
fields and verify that changing challenge responses leaves the selection unchanged.

## Run the harness

Build with `bun run build` and run `node tools/equation-recovery/run.mjs PACKET.json KEY.json`. The packet is a JSON array. Each case has `id`, `target`, `governing`, `exploratory`, `challenge`, and `synthetic`. Quantity objects have `name` and `unit`. Each observation has `inputs`, `observed`, and a positive `sigma`, all numerical in the declared units. Use opaque IDs such as `c1` for cases, `q1` for variables and `f1` for families. The scoring key maps case IDs to objects with `family` and boolean `positive`. The runner reads that key only after it has fitted and evaluated every case.

Use `node tools/equation-recovery/control.mjs` for the public development controls. The [CI workflow](../../.github/workflows/ci.yml) defines the automated replay triggers. The curator runs the blind packet from a checkout pinned to a commit and records that commit with the output. Publish aggregate results during the blind round. Keep per-case diagnoses and the curation ledger restricted until the evaluation is closed.

Within each case and split, the runner rejects exact copies of an observation with identical inputs, observed value and uncertainty. Independent measurements at the same inputs may differ in observed value or uncertainty. The curator is responsible for verifying their independence. Challenge inputs must differ from exploratory inputs.

## Graph comparison

Pass a third JSON file to the runner to add the graph arm. Its `folds` object maps each case ID to `heldOut`, `quantities`, `edges`, and `graphSha256`. Quantities map opaque graph names to units. Each edge declares an opaque `id`, an equivalence `family`, ordered `sources`, a `target`, a `formula`, and a validity `domain` using the catalog's condition grammar. Use coherent SI in formulas and conditions. The curator assigns aliases and equivalent representations to the same family.

The projection drops every edge in the held-out family before formula parsing, removes unused quantities, and checks the SHA-256 of the canonical JSON object `{quantities, edges}` against the frozen digest. Use the sorted-object-key canonicalizer in `src/composition/canonical-json.ts`, preserving the retained array order. With the governing quantities as the only seeds and no implicit identifications, structural propagation selects the first reachable producer in that order. The runner traces this single route to the target and freezes it before looking at observations. There is no fitted scale or challenge-time route substitution. A missing route or failed exploratory check abstains. A challenge point outside the frozen route's domain counts as a refutation, with no challenge test statistic. The runner verifies the fold's held-out family against the sealed key before publishing metrics.

With graph folds, the report includes `graphInputSha256`, the SHA-256 of the original graph file bytes. Each case's `graphEvidence.graphSha256` identifies the projected graph used for scoring.

## Observation-only model spaces

Dimensional analysis gives a base monomial with the target's dimension and a basis of dimensionless products. The native search first tries a monomial. When no native candidate is credible and there is no declared correction, the study also tries total-degree one, two and three polynomials in the dimensionless groups, multiplied by the base. Orient each group so its last participating input in governing order has a positive exponent. Restrict this fallback to one to three groups and strictly fewer fitted coefficients than exploratory rows. This limits it to three fits and at most twenty coefficients per fit. Use the existing weighted fit and choose the first degree that passes the exploratory test and distinguishes itself from a constant. This grammar can express homogeneous sums and interactions. Its expressivity depends on the chosen dimensionless basis.

Keep the selected coefficients and predictor fixed for challenge and replication. An undefined prediction in a withheld partition refutes the candidate on that partition and preserves its exploratory fit and diagnostics. Report the fitted polynomial coefficients in basis order. Benchmark recovery scores predictive survival of the selected hypothesis under the stated test. Establishing symbolic equivalence to a generating law requires additional evidence.
