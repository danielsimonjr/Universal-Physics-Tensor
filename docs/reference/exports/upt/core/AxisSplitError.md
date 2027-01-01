[Universal Physics Tensor Reference](../../index.md) / [core](index.md) / AxisSplitError

# AxisSplitError

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** class · **Entry:** `.` · **Source:** [`src/core/labeled-tensor.ts:223`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/core/labeled-tensor.ts#L223)

**Usage**

```ts
new AxisSplitError(message)
```

Thrown by `splitAxis` when the request is malformed: an unknown key, fewer than two parts, a non-positive/non-integer part size, a size product that does not match the original axis size, or a part key/id that collides.

## Import

```ts
import { AxisSplitError } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
class AxisSplitError
new AxisSplitError(message: string): AxisSplitError
```

## See Also

[`AxisMergeError`](AxisMergeError.md) · [`AxisMismatchError`](AxisMismatchError.md) · [`AxisOrderError`](AxisOrderError.md) · [`IdentityConflictError`](IdentityConflictError.md) · [`IndexNameMismatchError`](IndexNameMismatchError.md) · [`LabeledTensor`](LabeledTensor.md)

## Reference

- [Public API index](../../../API.md)
- [core category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/core/labeled-tensor.ts#L223`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/core/labeled-tensor.ts#L223)

<!-- END GENERATED -->
