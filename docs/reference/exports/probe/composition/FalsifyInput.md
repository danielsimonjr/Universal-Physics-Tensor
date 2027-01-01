[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / FalsifyInput

# FalsifyInput

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `./probe` · **Source:** [`src/composition/probe/falsify.ts:23`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/probe/falsify.ts#L23)

**Usage**

```ts
interface FalsifyInput
```

The candidate, data and declared limits that one falsification battery tests.

## Import

```ts
import type { FalsifyInput } from 'universal-physics-tensor/probe';
```

## Details

### TypeScript signatures

```ts
interface FalsifyInput
```

## Public Members

<a id="member-expr"></a>
- `readonly expr: ExprNode` — *Unverified: no doc comment*
<a id="member-dataset"></a>
- `readonly dataset?: ProbeDataset` — *Unverified: no doc comment*
<a id="member-prefactor"></a>
- `readonly prefactor?: number` — *Unverified: no doc comment*
<a id="member-claimedregimes"></a>
- `readonly claimedRegimes?: Readonly<Record<string, string>>` — *Unverified: no doc comment*
<a id="member-limits"></a>
- `readonly limits?: readonly DeclaredLimit[]` — *Unverified: no doc comment*
<a id="member-skipdimensional"></a>
- `readonly skipDimensional?: boolean` — *Unverified: no doc comment*

## See Also

[`FalsifyResult`](FalsifyResult.md) · [`BackendCandidate`](BackendCandidate.md) · [`BackendRequest`](BackendRequest.md) · [`BackendResponse`](BackendResponse.md) · [`CorpusComparisonResult`](CorpusComparisonResult.md) · [`CorpusMatch`](CorpusMatch.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/probe/falsify.ts#L23`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/probe/falsify.ts#L23)

<!-- END GENERATED -->
