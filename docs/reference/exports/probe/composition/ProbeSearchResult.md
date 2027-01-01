[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / ProbeSearchResult

# ProbeSearchResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `./probe` · **Source:** [`src/composition/probe/pipeline.ts:79`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/probe/pipeline.ts#L79)

**Usage**

```ts
interface ProbeSearchResult
```

The outcome of one probe search: its manifest, candidates, rankings and stop reason.

## Import

```ts
import type { ProbeSearchResult } from 'universal-physics-tensor/probe';
```

## Details

### TypeScript signatures

```ts
interface ProbeSearchResult
```

## Public Members

<a id="member-manifest"></a>
- `readonly manifest: DiscoveryRunManifest` — *Unverified: no doc comment*
<a id="member-candidates"></a>
- `readonly candidates: readonly ProbeCandidateRecord[]` — *Unverified: no doc comment*
<a id="member-ranked"></a>
- `readonly ranked: readonly RankedCandidate[]` — *Unverified: no doc comment*
<a id="member-rejections"></a>
- `readonly rejections: readonly ProbeRejectionRecord[]` — *Unverified: no doc comment*
<a id="member-fits"></a>
- `readonly fits: Readonly<Record<string, FitResult>>` — *Unverified: no doc comment*
<a id="member-falsifications"></a>
- `readonly falsifications: Readonly<Record<string, FalsifyResult>>` — *Unverified: no doc comment*
<a id="member-corpus"></a>
- `readonly corpus: Readonly<Record<string, CorpusComparisonResult>>` — *Unverified: no doc comment*
<a id="member-prefactornotes"></a>
- `readonly prefactorNotes: Readonly<Record<string, readonly string[]>>` — For a candidate equivalent to a corpus relation, the fitted prefactor against that relation's prefactor (see `corpusPrefactorNotes`).
<a id="member-wording"></a>
- `readonly wording: readonly string[]` — *Unverified: no doc comment*
<a id="member-stopreason"></a>
- `readonly stopReason: SearchStopReason` — *Unverified: no doc comment*

## See Also

[`ProbeSearchOptions`](ProbeSearchOptions.md) · [`BackendCandidate`](BackendCandidate.md) · [`BackendRequest`](BackendRequest.md) · [`BackendResponse`](BackendResponse.md) · [`CorpusComparisonResult`](CorpusComparisonResult.md) · [`CorpusMatch`](CorpusMatch.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/probe/pipeline.ts#L79`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/probe/pipeline.ts#L79)

<!-- END GENERATED -->
