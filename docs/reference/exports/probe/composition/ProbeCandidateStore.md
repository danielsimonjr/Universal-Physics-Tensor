[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / ProbeCandidateStore

# ProbeCandidateStore

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** class · **Entry:** `./probe` · **Source:** [`src/composition/probe/candidate-store.ts:106`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/probe/candidate-store.ts#L106)

**Usage**

```ts
new ProbeCandidateStore()
```

The in-memory store of probe candidate records and their rejections.

## Import

```ts
import { ProbeCandidateStore } from 'universal-physics-tensor/probe';
```

## Details

### TypeScript signatures

```ts
class ProbeCandidateStore
new ProbeCandidateStore(): ProbeCandidateStore
```

## Public Members

<a id="member-put"></a>
- `put(record: ProbeCandidateRecord): void` — Insert a freshly generated record (must be `generated`).
<a id="member-get"></a>
- `get(id: string): ProbeCandidateRecord | undefined` — *Unverified: no doc comment*
<a id="member-replace"></a>
- `replace(record: ProbeCandidateRecord): void` — Replace after `applyStatus`.
<a id="member-all"></a>
- `all(): readonly ProbeCandidateRecord[]` — *Unverified: no doc comment*
<a id="member-rememberrejection"></a>
- `rememberRejection(rec: ProbeRejectionRecord): void` — *Unverified: no doc comment*
<a id="member-isrejected"></a>
- `isRejected(canonicalAstHash: string, context: string): boolean` — True when an equivalent fingerprint was rejected in the same context.
<a id="member-rejectionlist"></a>
- `rejectionList(): readonly ProbeRejectionRecord[]` — *Unverified: no doc comment*

## See Also

[`BackendCandidate`](BackendCandidate.md) · [`BackendRequest`](BackendRequest.md) · [`BackendResponse`](BackendResponse.md) · [`CorpusComparisonResult`](CorpusComparisonResult.md) · [`CorpusMatch`](CorpusMatch.md) · [`DesignBounds`](DesignBounds.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/probe/candidate-store.ts#L106`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/probe/candidate-store.ts#L106)

<!-- END GENERATED -->
