[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / AliasDisposition

# AliasDisposition

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/composition/compose.ts:214`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/compose.ts#L214)

**Usage**

```ts
interface AliasDisposition
```

A recorded aliasing judgment for one duplicate source name in a composition. `'shared'` = one input deliberately feeds both slots (e.g. ST-2: one M is both the lens and the r_s source). `renameSecond` = split the collision: the SECOND operand's quantity is renamed, and the composed evaluator remaps the renamed input key back to the operand's internal name (vet A-4 — without the remap the rename is a no-op).

## Import

```ts
import type { AliasDisposition } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface AliasDisposition
```

## Public Members

<a id="member-name"></a>
- `readonly name: string` — *Unverified: no doc comment*
<a id="member-treatas"></a>
- `readonly treatAs: "shared" | { readonly renameSecond: string; }` — *Unverified: no doc comment*
<a id="member-rationale"></a>
- `readonly rationale: string` — *Unverified: no doc comment*
<a id="member-citation"></a>
- `readonly citation?: string` — *Unverified: no doc comment*

## See Also

[`composeEdges`](composeEdges.md) · [`ComposeOptions`](ComposeOptions.md) · [`minConfidence`](minConfidence.md) · [`QUANTITY_IDENTIFICATIONS`](QUANTITY_IDENTIFICATIONS.md) · [`QuantityIdentification`](QuantityIdentification.md) · [`SOURCE_ALIAS_DISPOSITIONS`](SOURCE_ALIAS_DISPOSITIONS.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/compose.ts#L214`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/compose.ts#L214)

<!-- END GENERATED -->
