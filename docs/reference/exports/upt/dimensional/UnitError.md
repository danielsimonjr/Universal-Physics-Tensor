[Universal Physics Tensor Reference](../../index.md) / [dimensional](index.md) / UnitError

# UnitError

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** class · **Entry:** `.` · **Source:** [`src/dimensional/units.ts:97`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/dimensional/units.ts#L97)

**Usage**

```ts
new UnitError(message)
```

The base of every error the unit readers throw: `parseUnit` for text that is not a unit expression (for example a number with a unit), `convertValue` for text that is not a number with a unit, for an affine target, and for a dimension mismatch. The subclasses name an unknown, refused or ambiguous unit.

## Import

```ts
import { UnitError } from 'universal-physics-tensor';
```

## TypeScript Signatures

```ts
class UnitError
new UnitError(message: string): UnitError
```

## Public Members

<a id="member-name"></a>
- `name: string` — *Unverified: no doc comment*
<a id="member-message"></a>
- `message: string` — *Unverified: no doc comment*
<a id="member-stack"></a>
- `stack?: string` — *Unverified: no doc comment*
<a id="member-cause"></a>
- `cause?: unknown` — *Unverified: no doc comment*

## See Also

[`AffineTemperature`](AffineTemperature.md) · [`AmbiguousUnitError`](AmbiguousUnitError.md) · [`ConvertedValue`](ConvertedValue.md) · [`convertValue`](convertValue.md) · [`ParsedUnit`](ParsedUnit.md) · [`parseUnit`](parseUnit.md)

## Reference

- [Public API index](../../../API.md)
- [dimensional category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/dimensional/units.ts#L97`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/dimensional/units.ts#L97)

<!-- END GENERATED -->
