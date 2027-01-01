[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / BridgeEdge

# BridgeEdge

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/composition/edge.ts:90`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/edge.ts#L90)

**Usage**

```ts
interface BridgeEdge
```

An edge in the composition graph.

## Import

```ts
import type { BridgeEdge } from 'universal-physics-tensor';
```

## Details

- `evaluate` is keyed by source-quantity `name`s. For catalog-backed edges, `beId` cross-references `BRIDGE_EQUATIONS`; diagonal-law edges have `beId: null` (BE-1–10 are not individually catalogued).

### TypeScript signatures

```ts
interface BridgeEdge
```

## Public Members

<a id="member-id"></a>
- `readonly id: string` — Graph id, e.g. 'be-42', 'law-schwarzschild-radius'.
<a id="member-beid"></a>
- `readonly beId: number | null` — Catalog cross-reference; null for diagonal laws.
<a id="member-kind"></a>
- `readonly kind: "bridge" | "law"` — Bridge (endpoints differ in regime) vs law (endpoints share regime).
<a id="member-label"></a>
- `readonly label: string` — Human-readable label.
<a id="member-sources"></a>
- `readonly sources: readonly Quantity[]` — Input quantities (n-ary).
<a id="member-aliases"></a>
- `readonly aliases?: Readonly<Record<string, readonly string[]>>` — Evaluator keys and the symbols a reader copies, keyed by source name. `evaluate`, the domain predicate, and `evaluateEdge` copy an alias onto that source name before the formula. Explain, search, map, and derive read the same record.
<a id="member-target"></a>
- `readonly target: Quantity` — Output quantity.
<a id="member-confidence"></a>
- `readonly confidence: EdgeConfidence` — *Unverified: no doc comment*
<a id="member-domain"></a>
- `readonly domain: ValidityDomain` — *Unverified: no doc comment*
<a id="member-evaluate"></a>
- `readonly evaluate: (inputs: Record<string, number>) => number` — Closed-form evaluator; keys are source-quantity names.
<a id="member-symbolic"></a>
- `readonly symbolic?: ExprNode` — OPTIONAL symbolic form of the target (v0.12 symbolic composition): an `ExprNode` whose leaf symbols are EITHER this edge's source-quantity NAMES (graph vocabulary, e.g. `'mass'`) or registered constant symbols (`hbar`, `c`, `G`, `k_B`, `8pi`, `ln2`, …). When present, `composeSymbolic` can thread it through a junction by AST substitution; a drift-guard test binds it to `evaluate`. Absent on numeric-only edges (the default).
<a id="member-citation"></a>
- `readonly citation: string` — *Unverified: no doc comment*
<a id="member-coefficientunset"></a>
- `readonly coefficientUnset?: boolean` — The canonical entry is dimensional and no sourced prefactor multiplies the monomial. The evaluator's leading 1 is that absence. It is not a recovered constant. Absent on catalog edges and on a dimensional entry whose table already supplies the factor, including a sourced 1.
<a id="member-formulafactors"></a>
- `readonly formulaFactors?: Readonly<Record<string, number>>` — Exponents of dimensionless counts the dimensional monomial cannot see. A fully-quantitative scalar AST records them (`N` in `P = N k_B T/V`, `one_minus_e_sq` in the Einstein perihelion formula). They are sources. Buckingham drops them, so the audit multiplies these exponents back in. Absent when the formula has no such count. A `scalar-up-to-constant` stub is not one of these.
<a id="member-eveninputs"></a>
- `readonly evenInputs?: readonly string[]` — Source names the scalar formula is an even function of. The evaluator takes the absolute value of each one. Buckingham still writes the dimensional exponent, which is odd for `√(q²)` and for `|q|`. Explain prints those names as magnitudes. Absent when no source is even.
<a id="member-identificationused"></a>
- `readonly identificationUsed?: { readonly from: string; readonly to: string; readonly rationale: string; readonly confidence?: EdgeConfidence; readonly citation?: string; }` — Provenance: the quantity identification the junction used, when a composed edge was formed via `QUANTITY_IDENTIFICATIONS` rather than a name match. Absent on primitive edges and name-matched compositions. (v0.8.0 punch-list: surfaced from the previously unused `findJunction` return.)
<a id="member-aliasdispositionsused"></a>
- `readonly aliasDispositionsUsed?: readonly { readonly name: string; readonly treatAs: 'shared' | { readonly renameSecond: string; }; readonly rationale: string; readonly citation?: string; }[]` — Provenance: alias dispositions consumed at composition (v0.11 Option D) — which duplicate-name collisions were resolved, and how.
<a id="member-relation"></a>
- `readonly relation?: RelationContract` — The typed relation this edge asserts, when one has been recorded.
<a id="member-regime"></a>
- `readonly regime?: Regime` — Where in π-group space this edge is claimed to apply, when a regime has been recorded (Atlas Phase 2). ADDITIVE, and it does NOT replace `domain`. The two are different claims: `domain.predicate` is an opaque closure over RAW inputs that may encode conditions no π-group captures — positivity, integer-ness, a branch cut — while a `Regime` is declarative inequalities over DIMENSIONLESS groups, traceable back to the dimension matrix. Replacing the predicate with a regime would discard those conditions invisibly, because the result still type-checks and still answers (design note §1). When both are present the validity domain is satisfied IFF `predicate(rawInputs) === true` AND `regimeHolds(piGroups).ok === true`. Logical AND, no precedence: neither side wins, and a `'unknown'` from `regimeHolds` is a failure to confirm validity, never validity. A regime is stated over π-groups, so the CALLER supplies the group values. Nothing in this library infers them from raw inputs — that would be a silent, lossy guess at the mapping. An edge without this field behaves exactly as it did before Phase 2.
<a id="member-conventions"></a>
- `readonly conventions?: Conventions` — Sign/unit choices the edge depends on.
<a id="member-counterexamples"></a>
- `readonly counterexamples?: readonly Counterexample[]` — Cases the edge does NOT cover, each with its witness.
<a id="member-relationderivedfrom"></a>
- `readonly relationDerivedFrom?: readonly [string, string]` — Provenance for a `relation` that `composeEdges` DERIVED from the composition table, rather than one an author recorded: the ids of the two operands, in composition order. Present only on composed edges whose BOTH operands carried a `relation`; absent everywhere else, including on every primitive catalog edge.

## See Also

[`CoefficientUnsetError`](CoefficientUnsetError.md) · [`CompositionAliasError`](CompositionAliasError.md) · [`CompositionDimensionError`](CompositionDimensionError.md) · [`CompositionJunctionError`](CompositionJunctionError.md) · [`EdgeConfidence`](EdgeConfidence.md) · [`evaluateEdge`](evaluateEdge.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/edge.ts#L90`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/edge.ts#L90)

<!-- END GENERATED -->
