[Universal Physics Tensor Reference](../../index.md) / [canonical](index.md) / LinkageResult

# LinkageResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/canonical/linkage.ts:41`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/canonical/linkage.ts#L41)

**Usage**

```ts
interface LinkageResult
```

One bridge↔canonical comparison.

## Import

```ts
import type { LinkageResult } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface LinkageResult
```

## Public Members

<a id="member-canonicalid"></a>
- `readonly canonicalId: string` — *Unverified: no doc comment*
<a id="member-bridgeid"></a>
- `readonly bridgeId: number` — *Unverified: no doc comment*
<a id="member-dimmatch"></a>
- `readonly dimMatch: boolean` — Inferred dimensions agree.
<a id="member-structuralmatch"></a>
- `readonly structuralMatch: boolean` — Same relation up to dimensionless factors (`normalForm`).
<a id="member-recovery"></a>
- `readonly recovery: RecoveryOutcome | null` — *Unverified: no doc comment*
<a id="member-classification"></a>
- `readonly classification: "dimensional-only" | "recovers" | "restates-canonical" | "unrelated"` — *Unverified: no doc comment*

## See Also

[`classifyLinkage`](classifyLinkage.md) · [`RecoveryOutcome`](RecoveryOutcome.md) · [`scanLinkages`](scanLinkages.md) · [`bridgesWithoutCanonicalPartner`](bridgesWithoutCanonicalPartner.md) · [`CANONICAL_BY_ID`](CANONICAL_BY_ID.md) · [`CANONICAL_EQUATIONS`](CANONICAL_EQUATIONS.md)

## Reference

- [Public API index](../../../API.md)
- [canonical category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/canonical/linkage.ts#L41`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/canonical/linkage.ts#L41)

<!-- END GENERATED -->
