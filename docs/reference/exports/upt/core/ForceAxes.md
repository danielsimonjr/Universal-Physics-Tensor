[Universal Physics Tensor Reference](../../index.md) / [core](index.md) / ForceAxes

# ForceAxes

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** type · **Entry:** `.` · **Source:** [`src/core/axes-registry.ts:42`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/core/axes-registry.ts#L42)

**Usage**

```ts
type ForceAxes
```

The force namespace of AxesRegistry: one index per `Force`.

## Import

```ts
import type { ForceAxes } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
type ForceAxes = { readonly [K in Force]: UniversalIndex<'force'> };
```

## See Also

[`Axes`](Axes.md) · [`AxesRegistry`](AxesRegistry.md) · [`InformationAxes`](InformationAxes.md) · [`ScaleAxes`](ScaleAxes.md) · [`SymmetryAxes`](SymmetryAxes.md)

## Reference

- [Public API index](../../../API.md)
- [core category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/core/axes-registry.ts#L42`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/core/axes-registry.ts#L42)

<!-- END GENERATED -->
