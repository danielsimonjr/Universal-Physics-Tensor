[Universal Physics Tensor Reference](../../index.md) / [core](index.md) / IndexNameMismatchError

# IndexNameMismatchError

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** class · **Entry:** `.` · **Source:** [`src/core/labeled-tensor.ts:133`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/core/labeled-tensor.ts#L133)

**Usage**

```ts
new IndexNameMismatchError(indexName, occurrences)
```

Thrown by `contract` when both operands carry the same index `name` and those occurrences do not all share one `UniversalIndexId`.

## Import

```ts
import { IndexNameMismatchError } from 'universal-physics-tensor';
```

## Details

- Decision #3 matches by id. A second `makeIndex` call with the same name is a different index. Returning the outer product hid that: the caller who meant one index got a higher-rank tensor and no ids. The error names every id. Distinct names stay an outer product.

## TypeScript Signatures

```ts
class IndexNameMismatchError
new IndexNameMismatchError(indexName: string, occurrences: readonly { id: UniversalIndexId; axis: AxisName; }[]): IndexNameMismatchError
```

## Public Members

<a id="member-indexname"></a>
- `readonly indexName: string` — *Unverified: no doc comment*
<a id="member-ids"></a>
- `readonly ids: readonly UniversalIndexId[]` — *Unverified: no doc comment*
<a id="member-name"></a>
- `name: string` — *Unverified: no doc comment*
<a id="member-message"></a>
- `message: string` — *Unverified: no doc comment*
<a id="member-stack"></a>
- `stack?: string` — *Unverified: no doc comment*
<a id="member-cause"></a>
- `cause?: unknown` — *Unverified: no doc comment*

## See Also

[`AxisMergeError`](AxisMergeError.md) · [`AxisMismatchError`](AxisMismatchError.md) · [`AxisOrderError`](AxisOrderError.md) · [`AxisSplitError`](AxisSplitError.md) · [`IdentityConflictError`](IdentityConflictError.md) · [`LabeledTensor`](LabeledTensor.md)

## Reference

- [Public API index](../../../API.md)
- [core category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/core/labeled-tensor.ts#L133`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/core/labeled-tensor.ts#L133)

<!-- END GENERATED -->
