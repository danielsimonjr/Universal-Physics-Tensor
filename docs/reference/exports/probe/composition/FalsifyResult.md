[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / FalsifyResult

# FalsifyResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `./probe` · **Source:** [`src/composition/probe/falsify.ts:33`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/probe/falsify.ts#L33)

**Usage**

```ts
interface FalsifyResult
```

The records, survival flag and counterexamples of one falsification battery.

## Import

```ts
import type { FalsifyResult } from 'universal-physics-tensor/probe';
```

## Details

### TypeScript signatures

```ts
interface FalsifyResult
```

## Public Members

<a id="member-records"></a>
- `readonly records: readonly FalsificationRecord[]` — *Unverified: no doc comment*
<a id="member-survived"></a>
- `readonly survived: boolean` — *Unverified: no doc comment*
<a id="member-counterexamples"></a>
- `readonly counterexamples: readonly Readonly<Record<string, number>>[]` — *Unverified: no doc comment*

## See Also

[`FalsifyInput`](FalsifyInput.md) · [`BackendCandidate`](BackendCandidate.md) · [`BackendRequest`](BackendRequest.md) · [`BackendResponse`](BackendResponse.md) · [`CorpusComparisonResult`](CorpusComparisonResult.md) · [`CorpusMatch`](CorpusMatch.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/probe/falsify.ts#L33`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/probe/falsify.ts#L33)

<!-- END GENERATED -->
