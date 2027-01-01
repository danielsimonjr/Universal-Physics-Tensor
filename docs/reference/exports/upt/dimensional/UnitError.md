[Universal Physics Tensor Reference](../../index.md) / [dimensional](index.md) / UnitError

# UnitError

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** class · **Entry:** `.` · **Source:** [`src/dimensional/units.ts:97`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/units.ts#L97)

**Usage**

```ts
new UnitError(message)
```

The base of every error the unit readers throw: `parseUnit` for text that is not a unit expression (for example a number with a unit), `convertValue` for text that is not a number with a unit, for an affine target, and for a dimension mismatch. The subclasses name an unknown, refused or ambiguous unit.

## Import

```ts
import { UnitError } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
class UnitError
new UnitError(message: string): UnitError
```

## See Also

[`AffineTemperature`](AffineTemperature.md) · [`AmbiguousUnitError`](AmbiguousUnitError.md) · [`ConvertedValue`](ConvertedValue.md) · [`convertValue`](convertValue.md) · [`ParsedUnit`](ParsedUnit.md) · [`parseUnit`](parseUnit.md)

## Reference

- [Public API index](../../../API.md)
- [dimensional category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/dimensional/units.ts#L97`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/units.ts#L97)

<!-- END GENERATED -->
