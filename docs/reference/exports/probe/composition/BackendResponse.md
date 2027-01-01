[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / BackendResponse

# BackendResponse

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `./probe` · **Source:** [`src/composition/probe/backend-protocol.ts:29`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/probe/backend-protocol.ts#L29)

**Usage**

```ts
interface BackendResponse
```

The parsed reply of a backend worker: its candidates, or an error.

## Import

```ts
import type { BackendResponse } from 'universal-physics-tensor/probe';
```

## Details

### TypeScript signatures

```ts
interface BackendResponse
```

## Public Members

<a id="member-ok"></a>
- `readonly ok: boolean` — *Unverified: no doc comment*
<a id="member-candidates"></a>
- `readonly candidates: readonly BackendCandidate[]` — *Unverified: no doc comment*
<a id="member-error"></a>
- `readonly error?: string` — *Unverified: no doc comment*

## See Also

[`BackendCandidate`](BackendCandidate.md) · [`BackendRequest`](BackendRequest.md) · [`CorpusComparisonResult`](CorpusComparisonResult.md) · [`CorpusMatch`](CorpusMatch.md) · [`DesignBounds`](DesignBounds.md) · [`DesignSuggestion`](DesignSuggestion.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/probe/backend-protocol.ts#L29`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/probe/backend-protocol.ts#L29)

<!-- END GENERATED -->
