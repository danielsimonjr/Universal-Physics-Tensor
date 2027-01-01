[Universal Physics Tensor Reference](../../index.md) / [core](index.md) / AxisMismatchError

# AxisMismatchError

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** class · **Entry:** `.` · **Source:** [`src/core/labeled-tensor.ts:71`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/core/labeled-tensor.ts#L71)

**Usage**

```ts
new AxisMismatchError(indexId, leftAxis, rightAxis)
```

Thrown by `contract` when two `UniversalIndex` values share an `id` but disagree on `axis`. Per Decision #7, this is a physics error caught at the wrapper level. Impossible if both operands use the `Axes` registry; defensive against off-registry `makeIndex` consumers.

## Import

```ts
import { AxisMismatchError } from 'universal-physics-tensor';
```

## TypeScript Signatures

```ts
class AxisMismatchError
new AxisMismatchError(indexId: UniversalIndexId, leftAxis: AxisName, rightAxis: AxisName): AxisMismatchError
```

## Public Members

<a id="member-indexid"></a>
- `readonly indexId: UniversalIndexId` — *Unverified: no doc comment*
<a id="member-leftaxis"></a>
- `readonly leftAxis: AxisName` — *Unverified: no doc comment*
<a id="member-rightaxis"></a>
- `readonly rightAxis: AxisName` — *Unverified: no doc comment*
<a id="member-name"></a>
- `name: string` — *Unverified: no doc comment*
<a id="member-message"></a>
- `message: string` — *Unverified: no doc comment*
<a id="member-stack"></a>
- `stack?: string` — *Unverified: no doc comment*
<a id="member-cause"></a>
- `cause?: unknown` — *Unverified: no doc comment*

## See Also

[`AxisMergeError`](AxisMergeError.md) · [`AxisOrderError`](AxisOrderError.md) · [`AxisSplitError`](AxisSplitError.md) · [`IdentityConflictError`](IdentityConflictError.md) · [`IndexNameMismatchError`](IndexNameMismatchError.md) · [`LabeledTensor`](LabeledTensor.md)

## Reference

- [Public API index](../../../API.md)
- [core category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/core/labeled-tensor.ts#L71`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/core/labeled-tensor.ts#L71)

<!-- END GENERATED -->
