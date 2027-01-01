[Universal Physics Tensor Reference](../../index.md) / [dimensional](index.md) / UPTError

# UPTError

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** class · **Entry:** `.` · **Source:** [`src/dimensional/errors.ts:12`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/dimensional/errors.ts#L12)

**Usage**

```ts
new UPTError(message, options)
```

Base class for all UPT-source errors.

## Import

```ts
import { UPTError } from 'universal-physics-tensor';
```

## TypeScript Signatures

```ts
class UPTError
new UPTError(message: string, options?: { readonly cause?: unknown; }): UPTError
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

[`DimensionMismatchError`](DimensionMismatchError.md) · [`DuplicateCoordinateWarning`](DuplicateCoordinateWarning.md) · [`ACCELERATION`](ACCELERATION.md) · [`ACTION`](ACTION.md) · [`add`](add.md) · [`AffineTemperature`](AffineTemperature.md)

## Reference

- [Public API index](../../../API.md)
- [dimensional category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/dimensional/errors.ts#L12`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/dimensional/errors.ts#L12)

<!-- END GENERATED -->
