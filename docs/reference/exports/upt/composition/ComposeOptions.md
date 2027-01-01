[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / ComposeOptions

# ComposeOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/composition/compose.ts:261`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/composition/compose.ts#L261)

**Usage**

```ts
interface ComposeOptions
```

Options for {@link composeEdges}.

## Import

```ts
import type { ComposeOptions } from 'universal-physics-tensor';
```

## TypeScript Signatures

```ts
interface ComposeOptions
```

## Public Members

<a id="member-identifications"></a>
- `readonly identifications?: readonly QuantityIdentification[]` — Extra identifications, consulted after the registered ones.
<a id="member-aliases"></a>
- `readonly aliases?: readonly AliasDisposition[]` — Alias dispositions for duplicate source names (v0.11 Option D); consulted after {@link SOURCE_ALIAS_DISPOSITIONS} entries for the composed id.

## See Also

[`AliasDisposition`](AliasDisposition.md) · [`composeEdges`](composeEdges.md) · [`minConfidence`](minConfidence.md) · [`QUANTITY_IDENTIFICATIONS`](QUANTITY_IDENTIFICATIONS.md) · [`QuantityIdentification`](QuantityIdentification.md) · [`SOURCE_ALIAS_DISPOSITIONS`](SOURCE_ALIAS_DISPOSITIONS.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/compose.ts#L261`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/composition/compose.ts#L261)

<!-- END GENERATED -->
