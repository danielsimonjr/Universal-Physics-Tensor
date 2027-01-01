[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / BackendRequest

# BackendRequest

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `./probe` · **Source:** [`src/composition/probe/backend-protocol.ts:14`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/probe/backend-protocol.ts#L14)

**Usage**

```ts
interface BackendRequest
```

One request line that the search sends to an expression-search backend worker.

## Import

```ts
import type { BackendRequest } from 'universal-physics-tensor/probe';
```

## Details

### TypeScript signatures

```ts
interface BackendRequest
```

## Public Members

<a id="member-problemid"></a>
- `readonly problemId: string` — *Unverified: no doc comment*
<a id="member-budgetms"></a>
- `readonly budgetMs: number` — *Unverified: no doc comment*
<a id="member-variables"></a>
- `readonly variables: readonly string[]` — *Unverified: no doc comment*
<a id="member-target"></a>
- `readonly target: string` — *Unverified: no doc comment*

## See Also

[`BackendCandidate`](BackendCandidate.md) · [`BackendResponse`](BackendResponse.md) · [`CorpusComparisonResult`](CorpusComparisonResult.md) · [`CorpusMatch`](CorpusMatch.md) · [`DesignBounds`](DesignBounds.md) · [`DesignSuggestion`](DesignSuggestion.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/probe/backend-protocol.ts#L14`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/probe/backend-protocol.ts#L14)

<!-- END GENERATED -->
