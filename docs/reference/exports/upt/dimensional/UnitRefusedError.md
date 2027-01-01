[Universal Physics Tensor Reference](../../index.md) / [dimensional](index.md) / UnitRefusedError

# UnitRefusedError

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** class · **Entry:** `.` · **Source:** [`src/dimensional/units.ts:117`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/dimensional/units.ts#L117)

**Usage**

```ts
new UnitRefusedError(message)
```

A unit the reader recognizes and refuses: a logarithmic or ratio unit, an ambiguous name such as `ton`, or an invalid temperature spelling.

## Import

```ts
import { UnitRefusedError } from 'universal-physics-tensor';
```

## TypeScript Signatures

```ts
class UnitRefusedError
new UnitRefusedError(message: string): UnitRefusedError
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
- Source [`src/dimensional/units.ts#L117`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/dimensional/units.ts#L117)

<!-- END GENERATED -->
