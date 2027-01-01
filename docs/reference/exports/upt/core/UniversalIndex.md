[Universal Physics Tensor Reference](../../index.md) / [core](index.md) / UniversalIndex

# UniversalIndex

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/core/universal-index.ts:66`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/core/universal-index.ts#L66)

**Usage**

```ts
interface UniversalIndex
```

A single physics-axis identity. `id` is the matching predicate for `LabeledTensor.contract` (Decision #3): two `UniversalIndex` values contract iff their `id`s are equal as branded UUIDs.

## Import

```ts
import type { UniversalIndex } from 'universal-physics-tensor';
```

## Details

- `axis` discriminates the namespace; `name` is the human-readable label (matching the `AxisName` union member, e.g. `'quantum'` for the `'scale'` namespace). `tags`, `limits`, `notes` are optional metadata from the §2.2 sketch — they do NOT affect contraction matching.

### TypeScript signatures

```ts
interface UniversalIndex<Axis extends AxisName = AxisName>
```

## Public Members

<a id="member-id"></a>
- `readonly id: UniversalIndexId` — *Unverified: no doc comment*
<a id="member-axis"></a>
- `readonly axis: Axis` — *Unverified: no doc comment*
<a id="member-name"></a>
- `readonly name: string` — *Unverified: no doc comment*
<a id="member-tags"></a>
- `readonly tags?: readonly string[]` — *Unverified: no doc comment*
<a id="member-limits"></a>
- `readonly limits?: { readonly min?: number; readonly max?: number; }` — *Unverified: no doc comment*
<a id="member-notes"></a>
- `readonly notes?: string` — *Unverified: no doc comment*

## See Also

[`AxisName`](AxisName.md) · [`makeIndex`](makeIndex.md) · [`MakeIndexOptions`](MakeIndexOptions.md) · [`UniversalIndexId`](UniversalIndexId.md)

## Reference

- [Public API index](../../../API.md)
- [core category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/core/universal-index.ts#L66`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/core/universal-index.ts#L66)

<!-- END GENERATED -->
