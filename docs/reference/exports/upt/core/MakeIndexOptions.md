[Universal Physics Tensor Reference](../../index.md) / [core](index.md) / MakeIndexOptions

# MakeIndexOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/core/universal-index.ts:84`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/core/universal-index.ts#L84)

**Usage**

```ts
interface MakeIndexOptions
```

Options accepted by `makeIndex` beyond the required `axis` + `name` arguments. All optional per the §2.2 sketch.

## Import

```ts
import type { MakeIndexOptions } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface MakeIndexOptions
```

## Public Members

<a id="member-tags"></a>
- `readonly tags?: readonly string[]` — *Unverified: no doc comment*
<a id="member-limits"></a>
- `readonly limits?: { readonly min?: number; readonly max?: number; }` — *Unverified: no doc comment*
<a id="member-notes"></a>
- `readonly notes?: string` — *Unverified: no doc comment*

## See Also

[`AxisName`](AxisName.md) · [`makeIndex`](makeIndex.md) · [`UniversalIndex`](UniversalIndex.md) · [`UniversalIndexId`](UniversalIndexId.md)

## Reference

- [Public API index](../../../API.md)
- [core category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/core/universal-index.ts#L84`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/core/universal-index.ts#L84)

<!-- END GENERATED -->
