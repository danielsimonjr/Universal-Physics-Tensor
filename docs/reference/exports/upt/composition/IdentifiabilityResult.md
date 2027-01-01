[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / IdentifiabilityResult

# IdentifiabilityResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/composition/identifiability.ts:104`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/identifiability.ts#L104)

**Usage**

```ts
interface IdentifiabilityResult
```

The result of classifying one target against one known set.

## Import

```ts
import type { IdentifiabilityResult } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface IdentifiabilityResult
```

## Public Members

<a id="member-target"></a>
- `readonly target: string` — The target quantity name that was classified.
<a id="member-known"></a>
- `readonly known: readonly string[]` — The known-quantity names (deduplicated).
<a id="member-verdict"></a>
- `readonly verdict: IdentifiabilityVerdict` — *Unverified: no doc comment*
<a id="member-derivations"></a>
- `readonly derivations: readonly string[]` — Ids of the distinct edges that independently derive the target from the known set — sources determinable WITHOUT using any edge into the target (so circular self-support is excluded). Empty ⟺ no physical derivation (under-determined, or determined only by identity).
<a id="member-surplusconstraints"></a>
- `readonly surplusConstraints: number` — Redundant derivations = falsifiable consistency constraints. For a non-given target the first derivation pins the value and the rest are checks (`max(0, |derivations| − 1)`); for a given (measured) target every derivation is a check (`|derivations|`).
<a id="member-blockingfrontier"></a>
- `readonly blockingFrontier: readonly string[]` — For under-determined targets: the upstream quantities that block determinability — on some path toward the target (a monomial law counts in either direction), not determinable from the known set, not themselves known. Knowing a sufficient subset moves the target toward determined. Empty when determinable.
<a id="member-determinable"></a>
- `readonly determinable: readonly string[]` — Every quantity determinable from the known set: the forward closure united with what the log-space rank determines through the monomial edges (`rank.determined`), sorted.
<a id="member-rank"></a>
- `readonly rank: RankIdentifiability` — The rank instrument's own report for this known set.

## See Also

[`classifyAll`](classifyAll.md) · [`classifyIdentifiability`](classifyIdentifiability.md) · [`forwardClosure`](forwardClosure.md) · [`identifiabilityByRank`](identifiabilityByRank.md) · [`IdentifiabilityOptions`](IdentifiabilityOptions.md) · [`IdentifiabilityVerdict`](IdentifiabilityVerdict.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/identifiability.ts#L104`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/identifiability.ts#L104)

<!-- END GENERATED -->
