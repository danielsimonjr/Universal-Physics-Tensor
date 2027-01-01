[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / QuantityIdentification

# QuantityIdentification

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/composition/compose.ts:103`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/compose.ts#L103)

**Usage**

```ts
interface QuantityIdentification
```

A reviewable quantity-identification judgment: the assertion that the quantity named `from` (an edge's target) IS the quantity named `to` (another edge's source), with the physics rationale on record.

## Import

```ts
import type { QuantityIdentification } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface QuantityIdentification
```

## Public Members

<a id="member-from"></a>
- `readonly from: string` — *Unverified: no doc comment*
<a id="member-to"></a>
- `readonly to: string` — *Unverified: no doc comment*
<a id="member-rationale"></a>
- `readonly rationale: string` — *Unverified: no doc comment*
<a id="member-confidence"></a>
- `readonly confidence?: EdgeConfidence` — Confidence in the physical identification. Omitted judgments default to speculative.
<a id="member-citation"></a>
- `readonly citation?: string` — *Unverified: no doc comment*

## See Also

[`AliasDisposition`](AliasDisposition.md) · [`composeEdges`](composeEdges.md) · [`ComposeOptions`](ComposeOptions.md) · [`minConfidence`](minConfidence.md) · [`QUANTITY_IDENTIFICATIONS`](QUANTITY_IDENTIFICATIONS.md) · [`SOURCE_ALIAS_DISPOSITIONS`](SOURCE_ALIAS_DISPOSITIONS.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/compose.ts#L103`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/compose.ts#L103)

<!-- END GENERATED -->
