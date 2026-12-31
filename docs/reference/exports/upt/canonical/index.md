[Universal Physics Tensor Reference](../../index.md) / canonical

# canonical

<!-- BEGIN GENERATED (api-docs-gen) -->

22 public exports in category **canonical**.

| Export | Kind | Description |
| --- | --- | --- |
| [`bridgesWithoutCanonicalPartner`](bridgesWithoutCanonicalPartner.md) | function | Catalog bridges with NO canonical correspondence partner yet — the explicit, logged coverage gap (review finding F2). Sorted by numeric id.  |
| [`CANONICAL_BY_ID`](CANONICAL_BY_ID.md) | const | Id → entry. |
| [`CANONICAL_EQUATIONS`](CANONICAL_EQUATIONS.md) | const | Every canonical equation in the registry. The L1 entries are grouped by physics domain, including relativity, electromagnetism and thermodyn |
| [`CANONICAL_TENSOR_CONFIG`](CANONICAL_TENSOR_CONFIG.md) | const | A `TensorConfig` whose axes cover every regime the canonical registry uses, so `seedCanonicalLaws` never trips axis-membership validation. T |
| [`canonicalByDomain`](canonicalByDomain.md) | function | Every entry in `domain`. |
| [`canonicalById`](canonicalById.md) | function | The entry with id `id`, or `undefined`. |
| [`CanonicalDomain`](CanonicalDomain.md) | type | Physics domain — indexes the registry and (later) the discovery kind filter. |
| [`CanonicalEquation`](CanonicalEquation.md) | interface | A canonical (textbook) physics equation. |
| [`CanonicalForms`](CanonicalForms.md) | interface | Disambiguators for forms that share a dimensional signature (finding F3). |
| [`canonicalToLaw`](canonicalToLaw.md) | function | Map a canonical entry onto the `PhysicalLaw` shape the L-layer consumes. Canonical laws are ground truth → `confidence: 1`. Regime axes map  |
| [`classifyLinkage`](classifyLinkage.md) | function | Compare one canonical entry against one bridge. |
| [`EpistemicStatus`](EpistemicStatus.md) | type | The strongest claim an entry supports:   - `dimensional`          — only the dimensional signature (L0).   - `scalar-up-to-constant`— the al |
| [`FieldEquationNode`](FieldEquationNode.md) | type | A field-equation predicate node (L2). Concrete node kinds live in the dimensional layer; widen this union as Maxwell/Klein–Gordon nodes land |
| [`LinkageResult`](LinkageResult.md) | interface | One bridge↔canonical comparison. |
| [`normalForm`](normalForm.md) | function | The normalized structural form of `node`. Equal strings ⇒ same relation up to dimensionless multiplicative factors. |
| [`partneredBridgeIds`](partneredBridgeIds.md) | function | Catalog bridge ids (string form) that at least one canonical entry names as a `partnerBridges` / `restatesBridge` correspondence. |
| [`RecoveryOutcome`](RecoveryOutcome.md) | interface | Best-effort numerical-recovery outcome. |
| [`scanLinkages`](scanLinkages.md) | function | Scan every canonical entry (with a scalar-AST) against every bridge RHS, and return the non-`unrelated` results — the physicist's linkage wo |
| [`seedCanonicalLaws`](seedCanonicalLaws.md) | function | Seed every canonical equation into `t`'s L-layer. Returns the count added. |
| [`SourcedGroupPrefactor`](SourcedGroupPrefactor.md) | interface | A sourced prefactor that is `coefficient · group^exponent` of a dimensionless group the record does not carry. |
| [`SourcedPrefactor`](SourcedPrefactor.md) | interface | One sourced prefactor: the exact dimensionless factor and the verbatim text it is read from. |
| [`structurallyEqual`](structurallyEqual.md) | function | Whether two scalar ASTs are the same relation up to dimensionless factors. |

<!-- END GENERATED -->
