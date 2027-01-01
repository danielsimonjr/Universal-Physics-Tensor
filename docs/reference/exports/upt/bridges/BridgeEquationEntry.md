[Universal Physics Tensor Reference](../../index.md) / [bridges](index.md) / BridgeEquationEntry

# BridgeEquationEntry

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/bridges/types.ts:45`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/bridges/types.ts#L45)

**Usage**

```ts
interface BridgeEquationEntry
```

One bridge equation as the catalog records it.

## Import

```ts
import type { BridgeEquationEntry } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface BridgeEquationEntry
```

## Public Members

<a id="member-id"></a>
- `id: number` — Stable catalog id. A field, never a code identifier.
<a id="member-name"></a>
- `name: string` — *Unverified: no doc comment*
<a id="member-category"></a>
- `category: string` — *Unverified: no doc comment*
<a id="member-category-name"></a>
- `category_name: string` — *Unverified: no doc comment*
<a id="member-bridges"></a>
- `bridges: [string, string]` — *Unverified: no doc comment*
<a id="member-domains"></a>
- `domains?: readonly string[]` — Application domains of the relation, from the closed list in the catalog schema. Search indexes them.
<a id="member-status"></a>
- `status: BridgeEquationStatus` — *Unverified: no doc comment*
<a id="member-context"></a>
- `context: string` — *Unverified: no doc comment*
<a id="member-formula-latex"></a>
- `formula_latex: string | null` — *Unverified: no doc comment*
<a id="member-source-part"></a>
- `source_part: "I" | "II" | "III" | "IV" | "V" | "VI"` — *Unverified: no doc comment*
<a id="member-source-section"></a>
- `source_section: string` — *Unverified: no doc comment*
<a id="member-known-issues"></a>
- `known_issues: KnownIssue[]` — *Unverified: no doc comment*
<a id="member-references"></a>
- `references: string[]` — *Unverified: no doc comment*
<a id="member-dependencies"></a>
- `dependencies: number[]` — *Unverified: no doc comment*
<a id="member-dimensional-signature"></a>
- `dimensional_signature: string | null` — *Unverified: no doc comment*
<a id="member-notes"></a>
- `notes: string` — *Unverified: no doc comment*
<a id="member-relation"></a>
- `relation?: RelationContract` — *Unverified: no doc comment*
<a id="member-regime"></a>
- `regime?: Regime` — *Unverified: no doc comment*
<a id="member-conventions"></a>
- `conventions?: Conventions` — *Unverified: no doc comment*
<a id="member-counterexamples"></a>
- `counterexamples?: readonly Counterexample[]` — *Unverified: no doc comment*

## See Also

[`BridgeEquationStatus`](BridgeEquationStatus.md) · [`BridgeIssueFixable`](BridgeIssueFixable.md) · [`BridgeIssueSeverity`](BridgeIssueSeverity.md) · [`KnownIssue`](KnownIssue.md)

## Reference

- [Public API index](../../../API.md)
- [bridges category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/bridges/types.ts#L45`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/bridges/types.ts#L45)

<!-- END GENERATED -->
