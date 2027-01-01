[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / composeEdges

# composeEdges

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/composition/compose.ts:327`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/compose.ts#L327)

**Usage**

```ts
composeEdges(first, second, opts?)
```

Compose two edges into a new edge (sequential composition through a shared quantity). See module docs for the definedness conditions.

## Import

```ts
import { composeEdges } from 'universal-physics-tensor';
```

## Details

- The composed edge's `sources` are `first.sources` followed by `second`'s remaining (non-junction) sources; `kind` is `'law'` only when both operands are laws; `beId` is null (a derived relation has no single catalog row).

### TypeScript signatures

```ts
function composeEdges(first: BridgeEdge, second: BridgeEdge, opts?: ComposeOptions): BridgeEdge
```

## See Also

[`AliasDisposition`](AliasDisposition.md) · [`ComposeOptions`](ComposeOptions.md) · [`minConfidence`](minConfidence.md) · [`QUANTITY_IDENTIFICATIONS`](QUANTITY_IDENTIFICATIONS.md) · [`QuantityIdentification`](QuantityIdentification.md) · [`SOURCE_ALIAS_DISPOSITIONS`](SOURCE_ALIAS_DISPOSITIONS.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/compose.ts#L327`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/compose.ts#L327)

<!-- END GENERATED -->
