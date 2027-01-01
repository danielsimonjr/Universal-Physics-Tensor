[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / DesignBounds

# DesignBounds

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `./probe` · **Source:** [`src/composition/probe/experiment-design.ts:14`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/probe/experiment-design.ts#L14)

**Usage**

```ts
interface DesignBounds
```

The variable ranges, forbidden regions and sigma that bound an experiment design.

## Import

```ts
import type { DesignBounds } from 'universal-physics-tensor/probe';
```

## Details

### TypeScript signatures

```ts
interface DesignBounds
```

## Public Members

<a id="member-variables"></a>
- `readonly variables: Readonly<Record<string, { min: number; max: number; steps?: number; }>>` — *Unverified: no doc comment*
<a id="member-forbidden"></a>
- `readonly forbidden?: readonly Readonly<Record<string, { min: number; max: number; }>>[]` — *Unverified: no doc comment*
<a id="member-sigma"></a>
- `readonly sigma?: number` — *Unverified: no doc comment*

## See Also

[`DesignSuggestion`](DesignSuggestion.md) · [`BackendCandidate`](BackendCandidate.md) · [`BackendRequest`](BackendRequest.md) · [`BackendResponse`](BackendResponse.md) · [`CorpusComparisonResult`](CorpusComparisonResult.md) · [`CorpusMatch`](CorpusMatch.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/probe/experiment-design.ts#L14`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/probe/experiment-design.ts#L14)

<!-- END GENERATED -->
