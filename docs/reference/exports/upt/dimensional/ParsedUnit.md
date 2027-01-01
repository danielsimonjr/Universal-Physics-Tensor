[Universal Physics Tensor Reference](../../index.md) / [dimensional](index.md) / ParsedUnit

# ParsedUnit

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/dimensional/units.ts:83`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/units.ts#L83)

**Usage**

```ts
interface ParsedUnit
```

A unit, as a scale to SI base units and a dimension.

## Import

```ts
import type { ParsedUnit } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface ParsedUnit
```

## Public Members

<a id="member-scale"></a>
- `readonly scale: number` — *Unverified: no doc comment*
<a id="member-dim"></a>
- `readonly dim: Dimension` — *Unverified: no doc comment*
<a id="member-affine"></a>
- `readonly affine?: AffineTemperature` — Set only for a lone affine temperature, which needs a reading.

## See Also

[`AffineTemperature`](AffineTemperature.md) · [`AmbiguousUnitError`](AmbiguousUnitError.md) · [`ConvertedValue`](ConvertedValue.md) · [`convertValue`](convertValue.md) · [`parseUnit`](parseUnit.md) · [`TemperatureReading`](TemperatureReading.md)

## Reference

- [Public API index](../../../API.md)
- [dimensional category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/dimensional/units.ts#L83`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/units.ts#L83)

<!-- END GENERATED -->
