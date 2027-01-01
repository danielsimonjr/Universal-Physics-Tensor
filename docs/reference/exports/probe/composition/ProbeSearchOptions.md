[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / ProbeSearchOptions

# ProbeSearchOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `./probe` · **Source:** [`src/composition/probe/pipeline.ts:66`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/probe/pipeline.ts#L66)

**Usage**

```ts
interface ProbeSearchOptions
```

The optional settings of one probe search: budget, run id, backend and corpus version.

## Import

```ts
import type { ProbeSearchOptions } from 'universal-physics-tensor/probe';
```

## Details

### TypeScript signatures

```ts
interface ProbeSearchOptions
```

## Public Members

<a id="member-budget"></a>
- `readonly budget?: SearchBudget` — *Unverified: no doc comment*
<a id="member-runid"></a>
- `readonly runId?: string` — *Unverified: no doc comment*
<a id="member-repositorycommit"></a>
- `readonly repositoryCommit?: string` — *Unverified: no doc comment*
<a id="member-holdouttol"></a>
- `readonly holdoutTol?: number` — *Unverified: no doc comment*
<a id="member-backendargv"></a>
- `readonly backendArgv?: readonly string[]` — *Unverified: no doc comment*
<a id="member-scalarsearch"></a>
- `readonly scalarSearch?: ProbeScalarSearchOptions` — Opt-in MathTS scalar-search candidate source (plan task P5). Absent: the search does not run.
<a id="member-corpusversion"></a>
- `readonly corpusVersion?: string` — *Unverified: no doc comment*
<a id="member-now"></a>
- `readonly now?: string` — *Unverified: no doc comment*

## See Also

[`ProbeSearchResult`](ProbeSearchResult.md) · [`BackendCandidate`](BackendCandidate.md) · [`BackendRequest`](BackendRequest.md) · [`BackendResponse`](BackendResponse.md) · [`CorpusComparisonResult`](CorpusComparisonResult.md) · [`CorpusMatch`](CorpusMatch.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/probe/pipeline.ts#L66`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/probe/pipeline.ts#L66)

<!-- END GENERATED -->
