[Universal Physics Tensor Reference](../../index.md) / [core](index.md) / SymmetryAxes

# SymmetryAxes

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** type · **Entry:** `.` · **Source:** [`src/core/axes-registry.ts:44`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/core/axes-registry.ts#L44)

**Usage**

```ts
type SymmetryAxes
```

The symmetry namespace of AxesRegistry: one index per `Symmetry`.

## Import

```ts
import type { SymmetryAxes } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
type SymmetryAxes = { readonly [K in Symmetry]: UniversalIndex<'symmetry'> };
```

## See Also

[`Axes`](Axes.md) · [`AxesRegistry`](AxesRegistry.md) · [`ForceAxes`](ForceAxes.md) · [`InformationAxes`](InformationAxes.md) · [`ScaleAxes`](ScaleAxes.md)

## Reference

- [Public API index](../../../API.md)
- [core category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/core/axes-registry.ts#L44`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/core/axes-registry.ts#L44)

<!-- END GENERATED -->
