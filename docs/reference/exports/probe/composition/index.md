[Universal Physics Tensor Reference](../../index.md) / composition

# composition

<!-- BEGIN GENERATED (api-docs-gen) -->

19 public exports in category **composition**.

| Export | Kind | Description |
| --- | --- | --- |
| [`BackendCandidate`](BackendCandidate.md) | interface | One candidate expression that an expression-search backend worker returns. |
| [`BackendRequest`](BackendRequest.md) | interface | One request line that the search sends to an expression-search backend worker. |
| [`BackendResponse`](BackendResponse.md) | interface | The parsed reply of a backend worker: its candidates, or an error. |
| [`CorpusComparisonResult`](CorpusComparisonResult.md) | interface | The result of comparing one expression with the in-repo corpus. |
| [`CorpusMatch`](CorpusMatch.md) | interface | One corpus entry that matches an expression, with the layer that holds it. |
| [`DesignBounds`](DesignBounds.md) | interface | The variable ranges, forbidden regions and sigma that bound an experiment design. |
| [`DesignSuggestion`](DesignSuggestion.md) | interface | One suggested experiment point, and how well it separates two hypotheses. |
| [`FalsifyInput`](FalsifyInput.md) | interface | The candidate, data and declared limits that one falsification battery tests. |
| [`FalsifyResult`](FalsifyResult.md) | interface | The records, survival flag and counterexamples of one falsification battery. |
| [`FitResult`](FitResult.md) | interface | The prefactor fit of one candidate, with its exploratory and holdout errors. |
| [`LimitCheckResult`](LimitCheckResult.md) | interface | The outcome of one declared-limit check, and whether it is fatal. |
| [`ProbeCandidateStore`](ProbeCandidateStore.md) | class | The in-memory store of probe candidate records and their rejections. |
| [`ProbeSearchOptions`](ProbeSearchOptions.md) | interface | The optional settings of one probe search: budget, run id, backend and corpus version. |
| [`ProbeSearchResult`](ProbeSearchResult.md) | interface | The outcome of one probe search: its manifest, candidates, rankings and stop reason. |
| [`ProblemFile`](ProblemFile.md) | interface | The JSON shape of a probe problem file, as read before validation. |
| [`RankedCandidate`](RankedCandidate.md) | interface | One probe candidate with its scores and whether it is on the Pareto front. |
| [`RawCandidate`](RawCandidate.md) | interface | A candidate that a generator emits, before scoring and falsification. |
| [`ResidualError`](ResidualError.md) | class | The error that residual evaluation throws, for example on a non-finite value. |
| [`SplitFileDatasets`](SplitFileDatasets.md) | interface | The exploratory and holdout datasets that one split JSON file holds. |

<!-- END GENERATED -->
