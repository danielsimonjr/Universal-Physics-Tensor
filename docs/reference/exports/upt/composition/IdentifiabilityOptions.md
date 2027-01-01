[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / IdentifiabilityOptions

# IdentifiabilityOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/composition/identifiability.ts:63`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/identifiability.ts#L63)

**Usage**

```ts
interface IdentifiabilityOptions
```

Options for the classifier.

## Import

```ts
import type { IdentifiabilityOptions } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface IdentifiabilityOptions
```

## Public Members

<a id="member-identifications"></a>
- `readonly identifications?: readonly QuantityIdentification[]` — Quantity identifications honored when expanding determinability (directed name-equivalences: `from` determinable ⟹ `to` determinable). Defaults to the registered QUANTITY_IDENTIFICATIONS, mirroring how `composeEdges` connects the graph. Pass `[]` for the pure physical-edge graph.

## See Also

[`classifyAll`](classifyAll.md) · [`classifyIdentifiability`](classifyIdentifiability.md) · [`forwardClosure`](forwardClosure.md) · [`identifiabilityByRank`](identifiabilityByRank.md) · [`IdentifiabilityResult`](IdentifiabilityResult.md) · [`IdentifiabilityVerdict`](IdentifiabilityVerdict.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/identifiability.ts#L63`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/identifiability.ts#L63)

<!-- END GENERATED -->
