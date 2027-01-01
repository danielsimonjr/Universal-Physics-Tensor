[Universal Physics Tensor Reference](../../index.md) / [dimensional](index.md) / AmbiguousUnitError

# AmbiguousUnitError

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** class · **Entry:** `.` · **Source:** [`src/dimensional/units.ts:131`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/dimensional/units.ts#L131)

**Usage**

```ts
new AmbiguousUnitError(text, readings)
```

A unit expression has more than one reading. The readings have different dimensions. The error keeps the readings in codepoint order. As a result, the message does not change when a producer lists the readings in a different order.

## Import

```ts
import { AmbiguousUnitError } from 'universal-physics-tensor';
```

## TypeScript Signatures

```ts
class AmbiguousUnitError
new AmbiguousUnitError(text: string, readings: readonly string[]): AmbiguousUnitError
```

## Public Members

<a id="member-readings"></a>
- `readonly readings: readonly string[]` — *Unverified: no doc comment*
<a id="member-text"></a>
- `readonly text: string` — *Unverified: no doc comment*
<a id="member-name"></a>
- `name: string` — *Unverified: no doc comment*
<a id="member-message"></a>
- `message: string` — *Unverified: no doc comment*
<a id="member-stack"></a>
- `stack?: string` — *Unverified: no doc comment*
<a id="member-cause"></a>
- `cause?: unknown` — *Unverified: no doc comment*

## See Also

[`AffineTemperature`](AffineTemperature.md) · [`ConvertedValue`](ConvertedValue.md) · [`convertValue`](convertValue.md) · [`ParsedUnit`](ParsedUnit.md) · [`parseUnit`](parseUnit.md) · [`TemperatureReading`](TemperatureReading.md)

## Reference

- [Public API index](../../../API.md)
- [dimensional category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/dimensional/units.ts#L131`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/dimensional/units.ts#L131)

<!-- END GENERATED -->
