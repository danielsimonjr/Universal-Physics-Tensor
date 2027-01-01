[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / LimitCheckResult

# LimitCheckResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `./probe` · **Source:** [`src/composition/probe/limits.ts:21`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/probe/limits.ts#L21)

**Usage**

```ts
interface LimitCheckResult
```

The outcome of one declared-limit check, and whether it is fatal.

## Import

```ts
import type { LimitCheckResult } from 'universal-physics-tensor/probe';
```

## Details

### TypeScript signatures

```ts
interface LimitCheckResult
```

## Public Members

<a id="member-id"></a>
- `readonly id: string` — *Unverified: no doc comment*
<a id="member-passed"></a>
- `readonly passed: boolean` — `outcome === 'held'`.
<a id="member-outcome"></a>
- `readonly outcome: LimitOutcome` — *Unverified: no doc comment*
<a id="member-evaluated"></a>
- `readonly evaluated: number` — Rows the candidate was evaluated on (finite prediction and a finite observation).
<a id="member-skipped"></a>
- `readonly skipped: number` — Rows the candidate threw on, or predicted a non-finite value for, or that have no finite observation.
<a id="member-claimeddomain"></a>
- `readonly claimedDomain: boolean` — *Unverified: no doc comment*
<a id="member-fatal"></a>
- `readonly fatal: boolean` — *Unverified: no doc comment*
<a id="member-detail"></a>
- `readonly detail: string` — *Unverified: no doc comment*

## See Also

[`BackendCandidate`](BackendCandidate.md) · [`BackendRequest`](BackendRequest.md) · [`BackendResponse`](BackendResponse.md) · [`CorpusComparisonResult`](CorpusComparisonResult.md) · [`CorpusMatch`](CorpusMatch.md) · [`DesignBounds`](DesignBounds.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/probe/limits.ts#L21`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/probe/limits.ts#L21)

<!-- END GENERATED -->
