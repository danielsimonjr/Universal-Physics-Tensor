[Universal Physics Tensor Reference](../../index.md) / [core](index.md) / makeIndex

# makeIndex

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/core/universal-index.ts:127`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/core/universal-index.ts#L127)

**Usage**

```ts
makeIndex(axis, name, opts?)
```

Factory: construct a fresh `UniversalIndex<Axis>` with a freshly generated UUID. Each call returns a NEW identity — two consecutive `makeIndex('scale', 'quantum')` calls produce two distinct `UniversalIndex` values. `LabeledTensor.contract` throws `IndexNameMismatchError` and names both ids (Decision #3). It does not treat that pair as an outer product.

## Import

```ts
import { makeIndex } from 'universal-physics-tensor';
```

## Details

- For stable consumer-facing identities, use the `Axes` registry (`src/core/axes-registry.ts`) — `Axes.scale.quantum` is the same reference across all import sites.

### TypeScript signatures

```ts
function makeIndex<Axis extends AxisName>(axis: Axis, name: string, opts?: MakeIndexOptions): UniversalIndex<Axis>
```

## See Also

[`AxisName`](AxisName.md) · [`MakeIndexOptions`](MakeIndexOptions.md) · [`UniversalIndex`](UniversalIndex.md) · [`UniversalIndexId`](UniversalIndexId.md)

## Reference

- [Public API index](../../../API.md)
- [core category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/core/universal-index.ts#L127`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/core/universal-index.ts#L127)

<!-- END GENERATED -->
