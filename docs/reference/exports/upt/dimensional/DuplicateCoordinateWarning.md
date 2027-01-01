[Universal Physics Tensor Reference](../../index.md) / [dimensional](index.md) / DuplicateCoordinateWarning

# DuplicateCoordinateWarning

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** class · **Entry:** `.` · **Source:** [`src/dimensional/errors.ts:268`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/dimensional/errors.ts#L268)

**Usage**

```ts
new DuplicateCoordinateWarning(coord, conflictingIndex)
```

Emitted (not thrown) via `process.emitWarning` when a covariant-derivative's `wrt` coordinate label collides with an existing free index of the operand and the env var `UPT_ALLOW_COORD_SHADOW=1` has opted in to downgraded handling. By default the collision throws `MetricSignatureError` (soundness over friendliness — silent wrong results are the worst failure mode).

## Import

```ts
import { DuplicateCoordinateWarning } from 'universal-physics-tensor';
```

## Details

- The dimensional layer owns this warning to avoid a dependency cycle. The numerical entry point re-exports it.
- A plain `class extends Error` under the ES2022 target: `instanceof` holds without a prototype reset.

## TypeScript Signatures

```ts
class DuplicateCoordinateWarning
new DuplicateCoordinateWarning(coord: string, conflictingIndex: string): DuplicateCoordinateWarning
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

[`DimensionMismatchError`](DimensionMismatchError.md) · [`UPTError`](UPTError.md) · [`ACCELERATION`](ACCELERATION.md) · [`ACTION`](ACTION.md) · [`add`](add.md) · [`AffineTemperature`](AffineTemperature.md)

## Reference

- [Public API index](../../../API.md)
- [dimensional category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/dimensional/errors.ts#L268`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/dimensional/errors.ts#L268)

<!-- END GENERATED -->
