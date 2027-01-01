[Universal Physics Tensor Reference](../../index.md) / composition

# composition

<!-- BEGIN GENERATED (api-docs-gen) -->

112 public exports in category **composition**.

| Export | Kind | Description |
| --- | --- | --- |
| [`adjudicationFor`](adjudicationFor.md) | function | Look up the verdict for an identification, order-insensitive. |
| [`ADJUDICATIONS`](ADJUDICATIONS.md) | const | The ledger: the `adjudications` block of `data/bridge-catalog.json`, read once. Append-only by convention; a record is corrected there, neve |
| [`AliasDisposition`](AliasDisposition.md) | interface | A recorded aliasing judgment for one duplicate source name in a composition. `'shared'` = one input deliberately feeds both slots (e.g. ST-2 |
| [`analyzeUserEquation`](analyzeUserEquation.md) | function | Parse + dimensionally analyze a user `TARGET = EXPR` against `catalogDims` (catalog quantity name → dimension). Throws {@link UserEquationEr |
| [`AnalyzeUserEquationOptions`](AnalyzeUserEquationOptions.md) | interface | Options for {@link analyzeUserEquation}. |
| [`annotateAdjudications`](annotateAdjudications.md) | function | Attach each candidate's recorded verdict, if any. A pure map: preserves order and length, and leaves candidates without a ledger entry untou |
| [`annotateConsequences`](annotateConsequences.md) | function | Annotate ranked candidates with their consequence signal. Order-preserving, 1:1 with the input; only candidates in a promising tier (`promis |
| [`AnnotatedCandidate`](AnnotatedCandidate.md) | type | A `VettedCandidate` with its recorded verdict attached, when the ledger has one for `a ≟ b`. The identification funnel (`rankDiscoveries`) n |
| [`BridgeEdge`](BridgeEdge.md) | interface | An edge in the composition graph. |
| [`buildVizModel`](buildVizModel.md) | function | Build the bipartite, clustered render model from a graph (+ optional overlay). Quantity names are canonicalized via `QUANTITY_IDENTIFICATION |
| [`CandidateGrounding`](CandidateGrounding.md) | interface | The epistemic-grounding ledger for one discovery candidate. |
| [`candidateId`](candidateId.md) | function | Stable identity for an identification hypothesis: the two quantity names, sorted, joined with `~`. Deliberately excludes score/verdict/dimen |
| [`CandidateSubstitution`](CandidateSubstitution.md) | interface | One directional substitution into a consuming relation. |
| [`CANONICAL_CONSTANTS`](CANONICAL_CONSTANTS.md) | const | The universal constants a canonical `governing` list may name, under every registered spelling, with SI value AND dimension: the canonical r |
| [`CANONICAL_GRAPH`](CANONICAL_GRAPH.md) | const | The standard-physics composition graph: every canonical equation as an `established` `law` edge. The bridge-free counterpart to `CATALOG_GRA |
| [`canonicalToEdges`](canonicalToEdges.md) | function | Project canonical equations into composition-graph edges (defaults to the full registry). See the module docstring for the modelling decisio |
| [`CATALOG_GRAPH`](CATALOG_GRAPH.md) | const | Every catalog relation as a graph edge, in catalog order. |
| [`classifyAll`](classifyAll.md) | function | Classify every quantity that is some edge's target, against one known set. The natural feeder for a retrodiction harness (mask a node, ask w |
| [`classifyIdentifiability`](classifyIdentifiability.md) | function | Classify the structural identifiability of `targetName` given `knownNames` over `edges`. See the module docs and docs/planning/Identifiabili |
| [`classifyProposal`](classifyProposal.md) | function | Classify ONE derived proposal against the canonical registry. `entailed` iff some canonical equation with a `scalarAst` has the SAME target  |
| [`CoefficientUnsetError`](CoefficientUnsetError.md) | class | The edge's coefficient has no sourced number and its group is unbound. |
| [`composeEdges`](composeEdges.md) | function | Compose two edges into a new edge (sequential composition through a shared quantity). See module docs for the definedness conditions. |
| [`ComposeOptions`](ComposeOptions.md) | interface | Options for {@link composeEdges}. |
| [`composeSymbolic`](composeSymbolic.md) | function | Compose two bridges SYMBOLICALLY: substitute `first`'s `symbolic` form into the junction leaf of `second`'s, validate the composed AST's dim |
| [`ComposeSymbolicOptions`](ComposeSymbolicOptions.md) | interface | Options for {@link composeSymbolic}. |
| [`CompositionAliasError`](CompositionAliasError.md) | class | The operands share a source name without a recorded disposition. Object identity alone cannot distinguish accidental aliasing from deliberat |
| [`CompositionCandidate`](CompositionCandidate.md) | interface | One successful pairwise composition found by the enumerator. |
| [`CompositionDimensionError`](CompositionDimensionError.md) | class | Composition failed: junction dimensions are not exactly equal. |
| [`CompositionJunctionError`](CompositionJunctionError.md) | class | Composition failed: no junction quantity matched. |
| [`ConsequenceAnnotatedCandidate`](ConsequenceAnnotatedCandidate.md) | type | A vetted candidate, plus its optional consequence signal and evidence. |
| [`ConsequenceEvidence`](ConsequenceEvidence.md) | interface | The evidence behind one consequence signal: the derived claim and any canonical match. |
| [`ConsequenceSignal`](ConsequenceSignal.md) | type | The consequence signal of a promising candidate: entailed, novel-consequence or inconclusive. |
| [`consistencyRatio`](consistencyRatio.md) | function | Domain-checked quotient `a(inputs) / b(inputs)` of two edges sharing source quantities. Throws {@link DomainViolationError } if either edge' |
| [`ConstantDef`](ConstantDef.md) | interface | A universal constant a canonical `governing` list may name: SI value + dim. Named by the public `CANONICAL_CONSTANTS`. |
| [`DerivationExplanation`](DerivationExplanation.md) | interface | One structural derivation of the target, with the recovered value when ground-truth values were supplied. |
| [`describeGrounding`](describeGrounding.md) | function | Derive the grounding ledger from a candidate's existing falsifier results. `consequence` is the optional consequence-annotation signal (from |
| [`dimensionAdjacency`](dimensionAdjacency.md) | function | For every distinct quantity whose `name` is absent from `referenceDims` but whose `dim` matches ≥1 reference quantity (dimensionless exclude |
| [`DimensionAdjacency`](DimensionAdjacency-interface-2.md) | interface | A name-divergent quantity and the reference quantities it dimension-matches. |
| [`DiscoveryOptions`](DiscoveryOptions.md) | interface | Options for the discovery loop. |
| [`DispositionRequired`](DispositionRequired.md) | interface | A pair that is junction- and dimension-compatible but whose composed sources would collide on a quantity name without a recorded disposition |
| [`EdgeConfidence`](EdgeConfidence.md) | type | Confidence grade — mirrors the catalog's status taxonomy. Composition demotes via {@link minConfidence }; it never promotes. |
| [`edgeToJunction`](edgeToJunction.md) | function | Map a `BridgeEdge` to a `VizJunction` (raw quantity names). |
| [`enumerateCompositions`](enumerateCompositions.md) | function | Enumerate all valid ordered pairwise compositions over `edges`. |
| [`EnumerationOptions`](EnumerationOptions.md) | type | Options of {@link enumerateCompositions}: the compose options plus the registered and seed id sets. |
| [`EnumerationReport`](EnumerationReport.md) | interface | Enumeration report. |
| [`EquationAnalysis`](EquationAnalysis.md) | interface | Full analysis of a user equation against a catalog name→dimension map: the `user` junction (for the graph), the dimensional verdict (RHS dim |
| [`EquationHint`](EquationHint.md) | interface | A "did you mean?" suggestion for an unmatched symbol. |
| [`equationLanding`](equationLanding.md) | function | Describe where `userJunctionId` sits in `model`: its component, the junctions it connects to, and the quantities that link it to them. |
| [`EquationLanding`](EquationLanding-interface-2.md) | interface | Where the injected user junction landed, computed from a built `VizModel`. |
| [`evaluateEdge`](evaluateEdge.md) | function | Domain-checked evaluation: throws {@link DomainViolationError} when `inputs` violate `edge.domain`, otherwise returns `edge.evaluate`. An al |
| [`evaluateRelation`](evaluateRelation.md) | function | Evaluate `id` at `bindings`. |
| [`Evaluation`](Evaluation.md) | type | A sourced number, or an unset coefficient. |
| [`ExplainOptions`](ExplainOptions.md) | interface | Options for {@link explainQuantity}. |
| [`explainQuantity`](explainQuantity.md) | function | Explain a quantity: synthesize the identifiability verdict, the recovered value + consistency (when values are supplied), and the dimensiona |
| [`ExtraOutput`](ExtraOutput.md) | interface | A further number an evaluator returns beside its value (be-52's `precession_arcsec_per_century`), with the unit and meaning its record state |
| [`ForceAxis`](ForceAxis.md) | type | Fundamental interaction. |
| [`forwardClosure`](forwardClosure.md) | function | The monotone forward closure: the least set ⊇ `knownNames` closed under "all of an edge's sources determinable ⟹ its target determinable", w |
| [`identifiabilityByRank`](identifiabilityByRank.md) | function | The log-space rank: which quantities the monomial edges determine from `knownNames`, whichever direction each law is read, how many independ |
| [`IdentifiabilityOptions`](IdentifiabilityOptions.md) | interface | Options for the classifier. |
| [`IdentifiabilityResult`](IdentifiabilityResult.md) | interface | The result of classifying one target against one known set. |
| [`IdentifiabilityVerdict`](IdentifiabilityVerdict.md) | type | The four-way structural-identifiability verdict. |
| [`InformationAxis`](InformationAxis.md) | type | Information measure. |
| [`minConfidence`](minConfidence.md) | function | Confidence demotion: the min of the two grades on the ordering established > speculative > highly-speculative. |
| [`Observable`](Observable.md) | interface | A composed quantity carrying its SYMBOLIC form and an executable evaluator — the shared return contract Part-IX §4 said was missing. |
| [`parseUserEquation`](parseUserEquation.md) | function | Parse a `TARGET = EXPR` equation into its target and source quantities. A malformed equation throws. |
| [`propagateUncertainty`](propagateUncertainty.md) | function | Propagate independent 1σ input uncertainties through an edge. |
| [`ProposedBridge`](ProposedBridge.md) | interface | A machine-DERIVED candidate bridge — the MATH ONLY. The algebraic consequence of an UNADJUDICATED identification; never a status claim. Stru |
| [`Quantity`](Quantity.md) | interface | A node in the composition graph: a physical quantity. |
| [`QUANTITY_IDENTIFICATIONS`](QUANTITY_IDENTIFICATIONS.md) | const | Registered quantity identifications. Each entry is a physics judgment intended for review — see CONTRIBUTING.md. |
| [`QuantityExplanation`](QuantityExplanation.md) | interface | The unified explanation of one quantity. |
| [`QuantityIdentification`](QuantityIdentification.md) | interface | A reviewable quantity-identification judgment: the assertion that the quantity named `from` (an edge's target) IS the quantity named `to` (a |
| [`rankDiscoveries`](rankDiscoveries.md) | function | Run the full discovery funnel: propose cross-cluster candidates, vet each against the inference suite, and rank — `promising` first, then `p |
| [`RankIdentifiability`](RankIdentifiability.md) | interface | What the log-space rank says about one known set, over the monomial edges of the graph. See the module docs: this is the second instrument b |
| [`RecoveryStep`](RecoveryStep.md) | type | One operation that supplied a recovered value, in dependency order. |
| [`RegimeAttributes`](RegimeAttributes.md) | interface | Sparse regime attributes — the classification axes demoted from container dimensions to node attributes. Values + the gated flags live in th |
| [`regimesDiffer`](regimesDiffer.md) | function | Graph membership criterion. Two attribute sets "differ" iff at least one registry axis is stated on BOTH sides with different values. Axes s |
| [`REGISTERED_COMPOSITION_IDS`](REGISTERED_COMPOSITION_IDS.md) | const | The registered composition ids (CT-*). CT-1b's 3-edge chain appears pairwise as its two links. |
| [`renderDotToSvg`](renderDotToSvg.md) | function | Render Graphviz DOT source (e.g. {@link buildVizModel }'s `toDot()`) to an SVG document string. Lazy-loads the optional `@viz-js/viz` peer. |
| [`RepresentativeValue`](RepresentativeValue.md) | interface | A sourced order-of-magnitude value for one quantity. |
| [`retrodict`](retrodict.md) | function | Sweep the graph: retrodict every over-determined node (the classifier is the feeder), plus any node with a supplied reference value. Returns |
| [`RetrodictionOptions`](RetrodictionOptions.md) | interface | Options for the harness. |
| [`RetrodictionOutcome`](RetrodictionOutcome.md) | type | Outcome of retrodicting one node. |
| [`RetrodictionPrediction`](RetrodictionPrediction.md) | interface | One derivation's recovered value for a masked node. |
| [`RetrodictionRefusal`](RetrodictionRefusal.md) | interface | One refused edge in a retrodiction, with the kind of refusal. |
| [`RetrodictionReport`](RetrodictionReport.md) | interface | Aggregate report across the swept nodes. |
| [`RetrodictionResult`](RetrodictionResult.md) | interface | The result of retrodicting one node. |
| [`retrodictNode`](retrodictNode.md) | function | Retrodict one node: mask it (source values from the target-removed graph), recover it via each incoming edge, and score the spread. |
| [`ScaleAxis`](ScaleAxis.md) | type | Length/energy scale regime. |
| [`ShortBinding`](ShortBinding.md) | interface | A one-letter user name bound to a catalog quantity (persona finding W6). |
| [`SOURCE_ALIAS_DISPOSITIONS`](SOURCE_ALIAS_DISPOSITIONS.md) | const | Registered alias dispositions, keyed by composed id (`first.id>>second.id`) — judgments live in reviewable registry data, mirroring {@link Q |
| [`StatisticsAxis`](StatisticsAxis.md) | type | Quantum statistics (the 7th axis — orthogonal to the other six). |
| [`SubstitutionScenario`](SubstitutionScenario.md) | interface | One coherent, sourced operating point for a relation. Values are in SI. |
| [`suggestByDimension`](suggestByDimension.md) | function | Catalog quantity names whose dimension equals `dim`, capped at `k` — the dimension-based "did you mean?" set once an unknown symbol's dimens |
| [`suggestQuantities`](suggestQuantities.md) | function | Up to `k` catalog names most similar to `name` — the "did you mean?" set for an unmatched user symbol. Ranked by edit distance first, then c |
| [`SvgRendererUnavailableError`](SvgRendererUnavailableError.md) | class | Thrown by {@link renderDotToSvg} when the optional `@viz-js/viz` peer is not installed. The message names the install command and the no-ins |
| [`SymbolicCompositionError`](SymbolicCompositionError.md) | class | Symbolic composition is undefined (no junction / missing `symbolic` / zero-occurrence substitution / dimensional mismatch). |
| [`SymbolicEvalError`](SymbolicEvalError.md) | class | A scalar `ExprNode` could not be evaluated (unsupported arm / unresolved leaf / non-finite result). |
| [`SymmetryAxis`](SymmetryAxis.md) | type | Symmetry class. |
| [`TopologyAxis`](TopologyAxis.md) | type | Topological classification (invariant type). |
| [`UncertaintyOptions`](UncertaintyOptions.md) | interface | Optional extras for {@link propagateUncertainty}. |
| [`UncertaintyResult`](UncertaintyResult.md) | interface | Result of a propagation. |
| [`UserEquation`](UserEquation.md) | interface | A parsed user equation: the target quantity and its source quantities, as written (underscores preserved; constants/numbers/functions remove |
| [`UserEquationError`](UserEquationError.md) | class | Thrown when a user equation cannot be parsed into a target + sources. |
| [`validityDomain`](validityDomain.md) | function | The validity domain a condition states, in the catalog's condition grammar (`v > 0 and abs(x) < 1`; `true` for none). The predicate, the des |
| [`ValidityDomain`](ValidityDomain-interface-2.md) | interface | Validity domain for a bridge. The predicate receives the same keyed inputs as `evaluate` and returns whether the edge's formula applies ther |
| [`VettedCandidate`](VettedCandidate.md) | interface | A candidate after vetting against the inference suite. |
| [`VizCluster`](VizCluster.md) | interface | One connected component of the bipartite graph. |
| [`VizFilterStats`](VizFilterStats.md) | interface | Why junctions were left out of a filtered map. |
| [`VizJunction`](VizJunction.md) | interface | A normalized equation junction: n source quantities → 1 target. The render model's unit of "equation", decoupled from both `BridgeEdge` and  |
| [`VizModel`](VizModel.md) | interface | The render model: normalized junctions, their connected components, and the two serializers. |
| [`VizOptions`](VizOptions.md) | interface | Options for {@link buildVizModel}. |
| [`VizStatus`](VizStatus.md) | type | Epistemic status of a junction — drives node colour/shape. Bridges carry their catalog confidence; `law` is a diagonal/established-physics e |

<!-- END GENERATED -->
