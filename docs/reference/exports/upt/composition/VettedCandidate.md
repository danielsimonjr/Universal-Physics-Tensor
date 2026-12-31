[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / VettedCandidate

# VettedCandidate

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/composition/discovery.ts:104`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/composition/discovery.ts#L104)

**Usage**

```ts
interface VettedCandidate
```

A candidate after vetting against the inference suite.

## Import

```ts
import type { VettedCandidate } from 'universal-physics-tensor';
```

## TypeScript Signatures

```ts
interface VettedCandidate
```

## Public Members

<a id="member-substitutions"></a>
- `readonly substitutions?: readonly CandidateSubstitution[]` — Optional scenario-level evidence. These runs do not change the ranking verdict.
<a id="member-a"></a>
- `readonly a: string` — *Unverified: no doc comment*
<a id="member-b"></a>
- `readonly b: string` — *Unverified: no doc comment*
<a id="member-dim"></a>
- `readonly dim: string` — Shared SI dimension (from the proposer).
<a id="member-touchescore"></a>
- `readonly touchesCore: boolean` — One endpoint is in the anchored (established) cluster.
<a id="member-samekind"></a>
- `readonly sameKind: boolean` — The names share a word token (same physical KIND).
<a id="member-mergescomponents"></a>
- `readonly mergesComponents: boolean` — Identifying a≡b merges two distinct connected components of the quantity graph — it connects physics the catalog keeps separate.
<a id="member-unlocksfromanchor"></a>
- `readonly unlocksFromAnchor: readonly string[]` — Quantities newly determinable from the anchor known-set once the identification is added (structural unlock). Sorted.
<a id="member-numericallyconsistent"></a>
- `readonly numericallyConsistent: boolean` — Retrodiction over the graph WITH the hypothesized identification creates no numerical contradiction in the anchor-reachable subgraph. The strong filter. A node whose routes already disagree in the base graph is the graph's finding (`retrodict` reports it) and does not make a candidate inconsistent; only a disagreement the hypothesis CREATES does.
<a id="member-inconsistentnodes"></a>
- `readonly inconsistentNodes: readonly string[]` — Nodes that became inconsistent under the identification and were not inconsistent in the base graph (the falsification, when `numericallyConsistent` is false). Sorted.
<a id="member-ordersapart"></a>
- `readonly ordersApart: number` — Orders of magnitude between the representative values of a and b (`|log10|va| − log10|vb||`), or `null` when either has no representative value (the gate abstained — see `magnitudeChecked`).
<a id="member-magnitudep"></a>
- `readonly magnitudeP?: number` — The calibrated STRENGTH of the magnitude falsifier against the two values' stated uncertainties: `2·Φ(−ordersApart / √(σ_a² + σ_b²))`, with σ in decades per representative value (`sigmaDecades`, default one decade: the table's "good to about one order"; an anchor-derived value takes the default; a value from the quantity's own equation, its propagated σ), through MathTS `normalCDF` of the negative argument so a far tail is not rounded to 0 by `1 − cdf`. It is reported BESIDE the verdict and changes no verdict: the clash threshold stays `ordersApart > maxOrders`. A small p says the two magnitudes are hard to reconcile at their stated precision; 2.9 decades at σ = 1 is p ≈ 0.040, no longer a clean pass, while 3.1 decades stays a clash. NOT a credibility score: it says nothing about whether the identification is true. `null` when the gate abstained. Optional on the type; the funnel always sets it.
<a id="member-magnitudechecked"></a>
- `readonly magnitudeChecked: boolean` — Both endpoints had a representative value, so the magnitude gate ran.
<a id="member-magnitudeusedanchor"></a>
- `readonly magnitudeUsedAnchor: boolean` — The magnitude gate read at least one endpoint value from the graph at the anchor (no static table entry) rather than the sourced table. A value the graph computes from registered constants alone, with no anchor input (the target of a source-less equation), is a constant and is not anchor-derived.
<a id="member-magnitudeanchorinvariant"></a>
- `readonly magnitudeAnchorInvariant?: boolean` — The magnitude comparison used an anchor-derived value, and the ratio of the two magnitudes does NOT move when every anchor input is rescaled by {@link ANCHOR_PROBE_FACTOR}. The graph then fixes the ratio at every anchor, so agreement in magnitude is an identity of the graph and not evidence for the identification. The case that exposed it: the anchor sets the temperature to the Hawking temperature of the anchor mass M, and then the thermal wavelength is exactly 4π ℓ_P for EVERY M. Its anchor-derived magnitude is not a representative magnitude of the quantity at all. A quantity whose value really is a constant is not anchor-derived: the sourced table states it, or the graph computes it from registered constants with no anchor input (`DiscoveryContext.constantValues`), and the probe does not withhold a comparison of two such values, which can fail by the clash threshold. A clash stays a clash (the graph itself fixes the two apart); only a pass is withheld, in `describeGrounding`. Optional on the type so hand-built candidates need not state it; the funnel always sets it.
<a id="member-magnitudederived"></a>
- `readonly magnitudeDerived?: readonly string[]` — The endpoints whose magnitude the gate took from the quantity's own equation (`own-equation-magnitude.ts`): no table value and no no-anchor constant, but an edge into it whose every source the table or the constants value, at a propagated σ within one decade. Such a value is not anchor-derived. Empty when neither endpoint's magnitude came from there. Optional on the type; the funnel always sets it.
<a id="member-magnitudemissing"></a>
- `readonly magnitudeMissing?: readonly string[]` — The endpoints with no representative magnitude (not in the sourced table, not a no-anchor constant, not derived from their own equation, not valued at the anchor) — why the magnitude gate abstained. Empty when it ran. Optional on the type; the funnel always sets it.
<a id="member-axisunstated"></a>
- `readonly axisUnstated?: readonly { readonly axis: string; readonly endpoints: readonly string[]; }[]` — Per gate axis that abstained, the endpoints that state no value on it — why the axis gate had nothing to compare. Optional; the funnel always sets it.
<a id="member-subsuming"></a>
- `readonly subsuming: boolean` — One endpoint name's hyphen-token set is a strict subset of the other's (`mass` ⊂ `reference-mass`) — a generic↔specific identification of the same KIND. Near-tautological (identifying a generic quantity with one of its own specializations), so it is barred from `promising`.
<a id="member-verdict"></a>
- `readonly verdict: "promising" | "promising-unchecked" | "inert" | "contradictory" | "magnitude-clash" | "axis-clash"` — - `magnitude-clash` — representative values differ by more than the                       threshold N orders (an independent falsification the                       single-anchor graph cannot make). Checked first. - `contradictory`   — breaks numerical consistency (a graph falsification). - `axis-clash`      — the identification's stated `scale`/`force` regime                       attributes disagree. A regime-LABEL prior against a                       literal identity (D1), not a physical test: it                       compares catalog labels and runs no computation, so                       it is never counted or described as a falsification. - `promising`       — consistent AND connects disconnected physics AND                       unlocks ≥1 quantity, AND the magnitude falsifier ran                       and could have failed ({@link hasMagnitudeEvidence}).                       Worth physicist review. - `promising-unchecked` — the same structure, but the magnitude falsifier                       never tested it: it abstained (an endpoint has no                       representative magnitude) or its pass is anchor-invariant                       and so could not fail. A separate count, never added to                       `promising` (AGENTS law 4). - `inert`           — consistent but structurally/numerically idle (a                       dimensional coincidence with no consequence).
<a id="member-score"></a>
- `readonly score: number` — Composite ranking score (higher = more worth review).
<a id="member-axischecked"></a>
- `readonly axisChecked: boolean` — At least one of the `scale`/`force` axes had a resolved (non-conflicting) value on BOTH endpoints, so the axis-compatibility gate produced a real comparison (whether or not it clashed). `false` means every gate axis abstained (silent on one/both sides, or a fold conflict) — the gate had nothing to check. Populated on EVERY candidate, independent of verdict.
<a id="member-axisclashes"></a>
- `readonly axisClashes: readonly string[]` — Per-axis clash descriptions (`'scale: quantum ≠ cosmological'`), sorted. Empty when no gate axis clashed — including when `axisChecked` is `false`, and even when a stronger falsifier (magnitude/contradictory) won the verdict (no falsifier shadows another's annotation).
<a id="member-canonicalkinds"></a>
- `readonly canonicalKinds: readonly string[]` — Standard-physics domains whose canonical equation has a TARGET of this candidate's dimension (Sub-project C). Informational context — an empty list means no canonical equation targets this dimension.
<a id="member-touchescanonical"></a>
- `readonly touchesCanonical: boolean` — At least one endpoint name is a quantity a canonical equation uses (weak name-based prior; informational).

## See Also

[`DiscoveryOptions`](DiscoveryOptions.md) · [`rankDiscoveries`](rankDiscoveries.md) · [`adjudicationFor`](adjudicationFor.md) · [`ADJUDICATIONS`](ADJUDICATIONS.md) · [`AliasDisposition`](AliasDisposition.md) · [`analyzeUserEquation`](analyzeUserEquation.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/discovery.ts#L104`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/composition/discovery.ts#L104)

<!-- END GENERATED -->
