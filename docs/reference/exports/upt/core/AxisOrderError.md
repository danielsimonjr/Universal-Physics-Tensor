[Universal Physics Tensor Reference](../../index.md) / [core](index.md) / AxisOrderError

# AxisOrderError

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** class · **Entry:** `.` · **Source:** [`src/core/labeled-tensor.ts:187`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/core/labeled-tensor.ts#L187)

**Usage**

```ts
new AxisOrderError(axisOrder, labelKeys)
```

Thrown by the `LabeledTensor` constructor when an explicit `axisOrder` is not a valid permutation of the label keys (wrong length, a key that is not a label, or a duplicate). Distinct from `LabeledTensorConstructionError` (which means label-count ≠ tensor-rank) so a consumer never reads a rank-mismatch field on an order error.

## Import

```ts
import { AxisOrderError } from 'universal-physics-tensor';
```

## TypeScript Signatures

```ts
class AxisOrderError
new AxisOrderError(axisOrder: readonly string[], labelKeys: readonly string[]): AxisOrderError
```

## Public Members

<a id="member-axisorder"></a>
- `readonly axisOrder: readonly string[]` — *Unverified: no doc comment*
<a id="member-labelkeys"></a>
- `readonly labelKeys: readonly string[]` — *Unverified: no doc comment*
<a id="member-name"></a>
- `name: string` — *Unverified: no doc comment*
<a id="member-message"></a>
- `message: string` — *Unverified: no doc comment*
<a id="member-stack"></a>
- `stack?: string` — *Unverified: no doc comment*
<a id="member-cause"></a>
- `cause?: unknown` — *Unverified: no doc comment*

## See Also

[`AxisMergeError`](AxisMergeError.md) · [`AxisMismatchError`](AxisMismatchError.md) · [`AxisSplitError`](AxisSplitError.md) · [`IdentityConflictError`](IdentityConflictError.md) · [`IndexNameMismatchError`](IndexNameMismatchError.md) · [`LabeledTensor`](LabeledTensor.md)

## Reference

- [Public API index](../../../API.md)
- [core category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/core/labeled-tensor.ts#L187`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/core/labeled-tensor.ts#L187)

<!-- END GENERATED -->
