[Universal Physics Tensor Reference](../../index.md) / [core](index.md) / ScaleAxes

# ScaleAxes

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** type · **Entry:** `.` · **Source:** [`src/core/axes-registry.ts:40`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/core/axes-registry.ts#L40)

**Usage**

```ts
type ScaleAxes
```

The scale namespace of AxesRegistry: one index per `PhysicalScale`.

## Import

```ts
import type { ScaleAxes } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
type ScaleAxes = { readonly [K in PhysicalScale]: UniversalIndex<'scale'> };
```

## See Also

[`Axes`](Axes.md) · [`AxesRegistry`](AxesRegistry.md) · [`ForceAxes`](ForceAxes.md) · [`InformationAxes`](InformationAxes.md) · [`SymmetryAxes`](SymmetryAxes.md)

## Reference

- [Public API index](../../../API.md)
- [core category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/core/axes-registry.ts#L40`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/core/axes-registry.ts#L40)

<!-- END GENERATED -->
