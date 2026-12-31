[Universal Physics Tensor Reference](../../index.md) / [core](index.md) / AxisMergeError

# AxisMergeError

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** class · **Entry:** `.` · **Source:** [`src/core/labeled-tensor.ts:209`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/core/labeled-tensor.ts#L209)

**Usage**

```ts
new AxisMergeError(message)
```

Thrown by `mergeAxes` when the request is malformed: fewer than two keys, an unknown key, keys that are not a contiguous run of engine-axis positions, or a merged key/id that collides with a surviving axis.

## Import

```ts
import { AxisMergeError } from 'universal-physics-tensor';
```

## TypeScript Signatures

```ts
class AxisMergeError
new AxisMergeError(message: string): AxisMergeError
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

[`AxisMismatchError`](AxisMismatchError.md) · [`AxisOrderError`](AxisOrderError.md) · [`AxisSplitError`](AxisSplitError.md) · [`IdentityConflictError`](IdentityConflictError.md) · [`IndexNameMismatchError`](IndexNameMismatchError.md) · [`LabeledTensor`](LabeledTensor.md)

## Reference

- [Public API index](../../../API.md)
- [core category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/core/labeled-tensor.ts#L209`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/core/labeled-tensor.ts#L209)

<!-- END GENERATED -->
