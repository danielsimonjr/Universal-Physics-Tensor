[Universal Physics Tensor Reference](../../index.md) / [dimensional](index.md) / convertValue

# convertValue

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/dimensional/units.ts:716`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/units.ts#L716)

**Usage**

```ts
convertValue(raw, target, temperature?)
```

Convert `raw` (`<number>[unit]`) into `target` (a unit expression). A bare number is taken to be in `target` already. The dimensions must agree.

## Import

```ts
import { convertValue } from 'universal-physics-tensor';
```

## Details

- The magnitude, the unit scales and the target scale are multiplied as exact rationals and rounded once, so `1 g/cm^3` in `kg/m^3` is 1000. An affine target (`degC`, `degF`) is read with the same `temperature` as the source.
- **Returns:** the value in `target`, and the unit the user gave (`''` for none).

### TypeScript signatures

```ts
function convertValue(raw: string, target: string, temperature?: TemperatureReading): ConvertedValue
```

## See Also

[`AffineTemperature`](AffineTemperature.md) · [`AmbiguousUnitError`](AmbiguousUnitError.md) · [`ConvertedValue`](ConvertedValue.md) · [`ParsedUnit`](ParsedUnit.md) · [`parseUnit`](parseUnit.md) · [`TemperatureReading`](TemperatureReading.md)

## Reference

- [Public API index](../../../API.md)
- [dimensional category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/dimensional/units.ts#L716`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/units.ts#L716)

<!-- END GENERATED -->
