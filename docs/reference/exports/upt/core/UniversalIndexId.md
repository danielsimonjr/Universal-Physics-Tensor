[Universal Physics Tensor Reference](../../index.md) / [core](index.md) / UniversalIndexId

# UniversalIndexId

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** type · **Entry:** `.` · **Source:** [`src/core/universal-index.ts:49`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/core/universal-index.ts#L49)

**Usage**

```ts
type UniversalIndexId
```

Branded UUID type for `UniversalIndex.id`. Carries a nominal-type brand so that consumers can't accidentally pass a plain string where an index id is expected. Created via `makeIndex()`.

## Import

```ts
import type { UniversalIndexId } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
type UniversalIndexId = string & {
  readonly __brand: 'UniversalIndexId';
};
```

## See Also

[`AxisName`](AxisName.md) · [`makeIndex`](makeIndex.md) · [`MakeIndexOptions`](MakeIndexOptions.md) · [`UniversalIndex`](UniversalIndex.md)

## Reference

- [Public API index](../../../API.md)
- [core category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/core/universal-index.ts#L49`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/core/universal-index.ts#L49)

<!-- END GENERATED -->
