[Universal Physics Tensor Reference](../../index.md) / [atlas](index.md) / AtlasBridge

# AtlasBridge

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `./atlas` · **Source:** [`src/atlas/types.ts:110`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/atlas/types.ts#L110)

**Usage**

```ts
interface AtlasBridge
```

Field set = Blueprint v2 §3.1 Bridge record + citations.

## Import

```ts
import type { AtlasBridge } from 'universal-physics-tensor/atlas';
```

## Details

### TypeScript signatures

```ts
interface AtlasBridge
```

## Public Members

<a id="member-id"></a>
- `readonly id: string` — `'ab-spring-lc'`.
<a id="member-relation"></a>
- `readonly relation: RelationType` — *Unverified: no doc comment*
<a id="member-premises"></a>
- `readonly premises: readonly string[]` — Model ids (many).
<a id="member-conclusion"></a>
- `readonly conclusion: string` — Model id (one).
<a id="member-transformation"></a>
- `readonly transformation: string` — `'u = x/x0 (or q/q0), τ = ω0 t'`.
<a id="member-inverse"></a>
- `readonly inverse?: string` — `'x = x0 u, t = τ/ω0'` — required for `exact-equivalence`.
<a id="member-preserves"></a>
- `readonly preserves: readonly string[]` — *Unverified: no doc comment*
<a id="member-doesnotpreserve"></a>
- `readonly doesNotPreserve: readonly string[]` — *Unverified: no doc comment*
<a id="member-sideconditions"></a>
- `readonly sideConditions: readonly string[]` — *Unverified: no doc comment*
<a id="member-bound"></a>
- `readonly bound?: ApproximationBound` — Required iff `relation === 'approximation'`.
<a id="member-regime"></a>
- `readonly regime: Regime` — *Unverified: no doc comment*
<a id="member-counterexamples"></a>
- `readonly counterexamples: readonly Counterexample[]` — *Unverified: no doc comment*
<a id="member-witnesses"></a>
- `readonly witnesses: readonly Witness[]` — There is NO `evidence` field. Every evidence tag is derived at read time by `deriveEvidence` from the witnesses, the formal reference and the counterexamples a record carries, against the committed witness results; the artifact serializer writes that derivation into the record. The sentence that a record stored its own set is the record from before this field was removed.
<a id="member-citations"></a>
- `readonly citations: readonly string[]` — *Unverified: no doc comment*
<a id="member-reviewstatus"></a>
- `readonly reviewStatus: "proposed" | "reviewed"` — *Unverified: no doc comment*
<a id="member-formalref"></a>
- `readonly formalRef?: FormalRef` — A machine-checked counterpart, when one genuinely exists (Phase 4, S4.6). Absent is the honest default: a statement with no checked counterpart gets no reference rather than an `'unreviewed'` placeholder.
<a id="member-normtransports"></a>
- `readonly normTransports?: readonly NormTransport[]` — Only on an `exact-equivalence`: the norms, and directions, the map is declared to transport a bound in. Absent means none.

## See Also

[`ApproximationBound`](ApproximationBound.md) · [`AtlasRejection`](AtlasRejection.md) · [`Counterexample`](Counterexample.md) · [`EvidenceTag`](EvidenceTag.md) · [`LimitCharacter`](LimitCharacter.md) · [`MissingDeltaAtError`](MissingDeltaAtError.md)

## Reference

- [Public API index](../../../API.md)
- [atlas category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/atlas/types.ts#L110`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/atlas/types.ts#L110)

<!-- END GENERATED -->
