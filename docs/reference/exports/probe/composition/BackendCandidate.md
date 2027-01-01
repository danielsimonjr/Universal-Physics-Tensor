[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / BackendCandidate

# BackendCandidate

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `./probe` · **Source:** [`src/composition/probe/backend-protocol.ts:22`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/probe/backend-protocol.ts#L22)

**Usage**

```ts
interface BackendCandidate
```

One candidate expression that an expression-search backend worker returns.

## Import

```ts
import type { BackendCandidate } from 'universal-physics-tensor/probe';
```

## Details

### TypeScript signatures

```ts
interface BackendCandidate
```

## Public Members

<a id="member-expression"></a>
- `readonly expression: ExprNode` — *Unverified: no doc comment*
<a id="member-prefactor"></a>
- `readonly prefactor?: number` — *Unverified: no doc comment*
<a id="member-note"></a>
- `readonly note?: string` — *Unverified: no doc comment*

## See Also

[`BackendRequest`](BackendRequest.md) · [`BackendResponse`](BackendResponse.md) · [`CorpusComparisonResult`](CorpusComparisonResult.md) · [`CorpusMatch`](CorpusMatch.md) · [`DesignBounds`](DesignBounds.md) · [`DesignSuggestion`](DesignSuggestion.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/probe/backend-protocol.ts#L22`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/probe/backend-protocol.ts#L22)

<!-- END GENERATED -->
