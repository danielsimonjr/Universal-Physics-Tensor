[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / DesignSuggestion

# DesignSuggestion

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `./probe` · **Source:** [`src/composition/probe/experiment-design.ts:111`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/probe/experiment-design.ts#L111)

**Usage**

```ts
interface DesignSuggestion
```

One suggested experiment point, and how well it separates two hypotheses.

## Import

```ts
import type { DesignSuggestion } from 'universal-physics-tensor/probe';
```

## Details

### TypeScript signatures

```ts
interface DesignSuggestion
```

## Public Members

<a id="member-point"></a>
- `readonly point: Readonly<Record<string, number>>` — *Unverified: no doc comment*
<a id="member-discrimination"></a>
- `readonly discrimination: number` — *Unverified: no doc comment*
<a id="member-h1"></a>
- `readonly h1: number` — *Unverified: no doc comment*
<a id="member-h2"></a>
- `readonly h2: number` — *Unverified: no doc comment*
<a id="member-abstained"></a>
- `readonly abstained?: boolean` — *Unverified: no doc comment*
<a id="member-reason"></a>
- `readonly reason?: string` — *Unverified: no doc comment*

## See Also

[`DesignBounds`](DesignBounds.md) · [`BackendCandidate`](BackendCandidate.md) · [`BackendRequest`](BackendRequest.md) · [`BackendResponse`](BackendResponse.md) · [`CorpusComparisonResult`](CorpusComparisonResult.md) · [`CorpusMatch`](CorpusMatch.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/probe/experiment-design.ts#L111`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/probe/experiment-design.ts#L111)

<!-- END GENERATED -->
