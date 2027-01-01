[Universal Physics Tensor Reference](../../index.md) / [core](index.md) / IdentityConflictError

# IdentityConflictError

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** class · **Entry:** `.` · **Source:** [`src/core/labeled-tensor.ts:101`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/core/labeled-tensor.ts#L101)

**Usage**

```ts
new IdentityConflictError(indexId, where)
```

Thrown by `contract` when the same `UniversalIndexId` appears in more than one non-contracted (free) position across the two operands. Same physical axis showing up free on both sides is physically meaningful (joint distribution) but the einsum machinery has no canonical way to disambiguate.

## Import

```ts
import { IdentityConflictError } from 'universal-physics-tensor';
```

## TypeScript Signatures

```ts
class IdentityConflictError
new IdentityConflictError(indexId: UniversalIndexId, where?: "one-operand" | "both-operands"): IdentityConflictError
```

## Public Members

<a id="member-indexid"></a>
- `readonly indexId: UniversalIndexId` — *Unverified: no doc comment*
<a id="member-name"></a>
- `name: string` — *Unverified: no doc comment*
<a id="member-message"></a>
- `message: string` — *Unverified: no doc comment*
<a id="member-stack"></a>
- `stack?: string` — *Unverified: no doc comment*
<a id="member-cause"></a>
- `cause?: unknown` — *Unverified: no doc comment*

## See Also

[`AxisMergeError`](AxisMergeError.md) · [`AxisMismatchError`](AxisMismatchError.md) · [`AxisOrderError`](AxisOrderError.md) · [`AxisSplitError`](AxisSplitError.md) · [`IndexNameMismatchError`](IndexNameMismatchError.md) · [`LabeledTensor`](LabeledTensor.md)

## Reference

- [Public API index](../../../API.md)
- [core category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/core/labeled-tensor.ts#L101`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/core/labeled-tensor.ts#L101)

<!-- END GENERATED -->
