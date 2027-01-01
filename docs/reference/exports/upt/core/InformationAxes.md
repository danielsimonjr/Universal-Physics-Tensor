[Universal Physics Tensor Reference](../../index.md) / [core](index.md) / InformationAxes

# InformationAxes

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** type · **Entry:** `.` · **Source:** [`src/core/axes-registry.ts:46`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/core/axes-registry.ts#L46)

**Usage**

```ts
type InformationAxes
```

The information namespace of {@link AxesRegistry}: one index per `InformationMeasure`.

## Import

```ts
import type { InformationAxes } from 'universal-physics-tensor';
```

## TypeScript Signatures

```ts
type InformationAxes = {
  readonly [K in InformationMeasure]: UniversalIndex<'information'>;
};
```

## See Also

[`Axes`](Axes.md) · [`AxesRegistry`](AxesRegistry.md) · [`ForceAxes`](ForceAxes.md) · [`ScaleAxes`](ScaleAxes.md) · [`SymmetryAxes`](SymmetryAxes.md)

## Reference

- [Public API index](../../../API.md)
- [core category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/core/axes-registry.ts#L46`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/core/axes-registry.ts#L46)

<!-- END GENERATED -->
