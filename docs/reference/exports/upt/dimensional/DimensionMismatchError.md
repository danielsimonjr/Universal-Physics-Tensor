[Universal Physics Tensor Reference](../../index.md) / [dimensional](index.md) / DimensionMismatchError

# DimensionMismatchError

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** class · **Entry:** `.` · **Source:** [`src/dimensional/errors.ts:23`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/dimensional/errors.ts#L23)

**Usage**

```ts
new DimensionMismatchError(message, expected, actual)
```

Thrown by add/sub and equation-level checks when dimensions disagree.

## Import

```ts
import { DimensionMismatchError } from 'universal-physics-tensor';
```

## TypeScript Signatures

```ts
class DimensionMismatchError
new DimensionMismatchError(message: string, expected: Dimension, actual: Dimension): DimensionMismatchError
```

## Public Members

<a id="member-expected"></a>
- `readonly expected: Dimension` — *Unverified: no doc comment*
<a id="member-actual"></a>
- `readonly actual: Dimension` — *Unverified: no doc comment*
<a id="member-name"></a>
- `name: string` — *Unverified: no doc comment*
<a id="member-message"></a>
- `message: string` — *Unverified: no doc comment*
<a id="member-stack"></a>
- `stack?: string` — *Unverified: no doc comment*
<a id="member-cause"></a>
- `cause?: unknown` — *Unverified: no doc comment*

## See Also

[`DuplicateCoordinateWarning`](DuplicateCoordinateWarning.md) · [`UPTError`](UPTError.md) · [`ACCELERATION`](ACCELERATION.md) · [`ACTION`](ACTION.md) · [`add`](add.md) · [`AffineTemperature`](AffineTemperature.md)

## Reference

- [Public API index](../../../API.md)
- [dimensional category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/dimensional/errors.ts#L23`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/dimensional/errors.ts#L23)

<!-- END GENERATED -->
