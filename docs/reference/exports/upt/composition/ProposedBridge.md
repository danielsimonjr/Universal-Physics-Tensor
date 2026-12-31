[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / ProposedBridge

# ProposedBridge

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/composition/proposed-bridges.ts:182`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/composition/proposed-bridges.ts#L182)

**Usage**

```ts
interface ProposedBridge
```

A machine-DERIVED candidate bridge — the MATH ONLY. The algebraic consequence of an UNADJUDICATED identification; never a status claim. Structurally distinct from `BridgeEquationEntry` (omits every physics-judgment field) and carries the literal `status: 'unadjudicated'`, which is NOT a `BridgeEquationStatus`.

## Import

```ts
import type { ProposedBridge } from 'universal-physics-tensor';
```

## TypeScript Signatures

```ts
interface ProposedBridge
```

## Public Members

<a id="member-id"></a>
- `readonly id: string` — `IC-<sorted-a>--<sorted-b>--<solvedFor>`.
<a id="member-derivedfrom"></a>
- `readonly derivedFrom: { readonly identification: { readonly a: string; readonly b: string; readonly dim: string; readonly magnitudeEvidence: boolean; }; readonly sourceEquationIds: readonly [string, string]; readonly so...` — *Unverified: no doc comment*
<a id="member-target"></a>
- `readonly target: DimensionalVariable` — *Unverified: no doc comment*
<a id="member-governing"></a>
- `readonly governing: readonly DimensionalVariable[]` — Free (non-constant) inputs of the derived relation.
<a id="member-formulalatex"></a>
- `readonly formulaLatex: string` — *Unverified: no doc comment*
<a id="member-scalarast"></a>
- `readonly scalarAst: ExprNode` — Dimensionally-VALIDATED derived RHS (round-trips to `dimensionalSignature`).
<a id="member-dimensionalsignature"></a>
- `readonly dimensionalSignature: string` — `format()` of the inferred dimension — same convention as the catalog.
<a id="member-provenance"></a>
- `readonly provenance: string` — Mechanical derivation description — NO physics claim.
<a id="member-alsoderivablefrom"></a>
- `readonly alsoDerivableFrom: readonly string[]` — Other identifications that derive the SAME relation (same normal form, up to dimensionless constants), collapsed into this proposal by the dedup pass. Empty unless a wider candidate scope produced structural duplicates.
<a id="member-status"></a>
- `readonly status: "unadjudicated"` — ALWAYS the literal 'unadjudicated'. NOT a BridgeEquationStatus.
<a id="member-evaluate"></a>
- `evaluate(values: Readonly<Record<string, number>>): number` — Numerically evaluate the derived RHS; constants auto-resolve, supply the free `governing` leaves (e.g. `{ T: 300 }`).

## See Also

[`adjudicationFor`](adjudicationFor.md) · [`ADJUDICATIONS`](ADJUDICATIONS.md) · [`AliasDisposition`](AliasDisposition.md) · [`analyzeUserEquation`](analyzeUserEquation.md) · [`AnalyzeUserEquationOptions`](AnalyzeUserEquationOptions.md) · [`annotateAdjudications`](annotateAdjudications.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/proposed-bridges.ts#L182`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/composition/proposed-bridges.ts#L182)

<!-- END GENERATED -->
