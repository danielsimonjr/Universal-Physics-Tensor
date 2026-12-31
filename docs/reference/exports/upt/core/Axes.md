[Universal Physics Tensor Reference](../../index.md) / [core](index.md) / Axes

# Axes

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** const · **Entry:** `.` · **Source:** [`src/core/axes-registry.ts:112`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/core/axes-registry.ts#L112)

**Usage**

```ts
Axes
```

The canonical `Axes` registry. Same object across all import sites; entry references stable across all reads.

## Import

```ts
import { Axes } from 'universal-physics-tensor';
```

## Details

- Usage:   import { Axes } from 'universal-physics-tensor';   const myIdx = Axes.scale.quantum; // UniversalIndex<'scale'>
- Two `LabeledTensor`s contracting on `Axes.scale.quantum` produce a contraction. Two fresh `makeIndex('scale', 'quantum')` calls are different ids: `contract` throws `IndexNameMismatchError` and names both ids. Use the registry for shared identity (Decision #4).

## TypeScript Signatures

```ts
const Axes: AxesRegistry
```

## See Also

[`AxesRegistry`](AxesRegistry.md) · [`ForceAxes`](ForceAxes.md) · [`InformationAxes`](InformationAxes.md) · [`ScaleAxes`](ScaleAxes.md) · [`SymmetryAxes`](SymmetryAxes.md)

## Reference

- [Public API index](../../../API.md)
- [core category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/core/axes-registry.ts#L112`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/core/axes-registry.ts#L112)

<!-- END GENERATED -->
