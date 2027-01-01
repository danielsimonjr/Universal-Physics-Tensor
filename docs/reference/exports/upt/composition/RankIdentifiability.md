[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / RankIdentifiability

# RankIdentifiability

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/composition/identifiability.ts:81`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/identifiability.ts#L81)

**Usage**

```ts
interface RankIdentifiability
```

What the log-space rank says about one known set, over the monomial edges of the graph. See the module docs: this is the second instrument beside the forward closure, and its numbers are not the closure's.

## Import

```ts
import type { RankIdentifiability } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface RankIdentifiability
```

## Public Members

<a id="member-determined"></a>
- `readonly determined: readonly string[]` — Every quantity whose column is zero in every null-space basis vector, sorted.
<a id="member-determinedbyrankonly"></a>
- `readonly determinedByRankOnly: readonly string[]` — The quantities the rank determines that the forward closure does not, sorted.
<a id="member-surpluschecks"></a>
- `readonly surplusChecks: number` — Independent consistency checks the system carries: distinct rows (a restated monomial is one row) minus the rank. Zero when every row is needed to determine what it determines.
<a id="member-usedinreverse"></a>
- `readonly usedInReverse: readonly string[]` — Ids of the monomial edges the rank read against their direction: a source of the edge is determined, and not by the forward closure over the monomial edges. A caller whose validity domain is stated on the sources may refuse these.
<a id="member-monomialedges"></a>
- `readonly monomialEdges: readonly string[]` — Ids of the edges that contributed a row (a readable monomial, target not among its sources).

## See Also

[`classifyAll`](classifyAll.md) · [`classifyIdentifiability`](classifyIdentifiability.md) · [`forwardClosure`](forwardClosure.md) · [`identifiabilityByRank`](identifiabilityByRank.md) · [`IdentifiabilityOptions`](IdentifiabilityOptions.md) · [`IdentifiabilityResult`](IdentifiabilityResult.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/identifiability.ts#L81`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/identifiability.ts#L81)

<!-- END GENERATED -->
