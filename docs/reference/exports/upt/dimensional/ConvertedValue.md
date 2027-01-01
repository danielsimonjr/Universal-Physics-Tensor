[Universal Physics Tensor Reference](../../index.md) / [dimensional](index.md) / ConvertedValue

# ConvertedValue

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/dimensional/units.ts:695`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/units.ts#L695)

**Usage**

```ts
interface ConvertedValue
```

A value converted into a declared unit.

## Import

```ts
import type { ConvertedValue } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface ConvertedValue
```

## Public Members

<a id="member-value"></a>
- `readonly value: number` — *Unverified: no doc comment*
<a id="member-given"></a>
- `readonly given: string` — The unit the user gave; `''` for a bare number.
<a id="member-cycles"></a>
- `readonly cycles?: number` — Net power of cycle-counting units in `given` (1 for `Hz` or `rpm`); absent when 0.
<a id="member-affine"></a>
- `readonly affine?: AffineTemperature` — Set when `given` is a lone affine temperature.

## See Also

[`AffineTemperature`](AffineTemperature.md) · [`AmbiguousUnitError`](AmbiguousUnitError.md) · [`convertValue`](convertValue.md) · [`ParsedUnit`](ParsedUnit.md) · [`parseUnit`](parseUnit.md) · [`TemperatureReading`](TemperatureReading.md)

## Reference

- [Public API index](../../../API.md)
- [dimensional category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/dimensional/units.ts#L695`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/units.ts#L695)

<!-- END GENERATED -->
