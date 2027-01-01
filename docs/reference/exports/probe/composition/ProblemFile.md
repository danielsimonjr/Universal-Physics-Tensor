[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / ProblemFile

# ProblemFile

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `./probe` · **Source:** [`src/composition/probe/problem.ts:113`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/probe/problem.ts#L113)

**Usage**

```ts
interface ProblemFile
```

The JSON shape of a probe problem file, as read before validation.

## Import

```ts
import type { ProblemFile } from 'universal-physics-tensor/probe';
```

## Details

### TypeScript signatures

```ts
interface ProblemFile
```

## Public Members

<a id="member-gap"></a>
- `readonly gap?: { readonly id?: string; readonly kind?: string; readonly summary?: string; }` — *Unverified: no doc comment*
<a id="member-target"></a>
- `readonly target: { readonly name: string; readonly dim: string; }` — *Unverified: no doc comment*
<a id="member-governing"></a>
- `readonly governing: readonly { readonly name: string; readonly dim: string; }[]` — *Unverified: no doc comment*
<a id="member-exploratory"></a>
- `readonly exploratory?: unknown` — *Unverified: no doc comment*
<a id="member-holdout"></a>
- `readonly holdout?: unknown` — *Unverified: no doc comment*
<a id="member-observationspath"></a>
- `readonly observationsPath?: string` — *Unverified: no doc comment*
<a id="member-baseline"></a>
- `readonly baseline?: ExprNode` — *Unverified: no doc comment*
<a id="member-discrepancy"></a>
- `readonly discrepancy?: DiscrepancyDefinition` — *Unverified: no doc comment*
<a id="member-assumptions"></a>
- `readonly assumptions?: readonly string[]` — *Unverified: no doc comment*
<a id="member-limits"></a>
- `readonly limits?: readonly DeclaredLimit[]` — *Unverified: no doc comment*
<a id="member-claimedregimes"></a>
- `readonly claimedRegimes?: Readonly<Record<string, string>>` — *Unverified: no doc comment*
<a id="member-observationalboundids"></a>
- `readonly observationalBoundIds?: readonly string[]` — *Unverified: no doc comment*

## See Also

[`BackendCandidate`](BackendCandidate.md) · [`BackendRequest`](BackendRequest.md) · [`BackendResponse`](BackendResponse.md) · [`CorpusComparisonResult`](CorpusComparisonResult.md) · [`CorpusMatch`](CorpusMatch.md) · [`DesignBounds`](DesignBounds.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/probe/problem.ts#L113`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/probe/problem.ts#L113)

<!-- END GENERATED -->
