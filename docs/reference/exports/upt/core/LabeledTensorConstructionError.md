[Universal Physics Tensor Reference](../../index.md) / [core](index.md) / LabeledTensorConstructionError

# LabeledTensorConstructionError

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** class · **Entry:** `.` · **Source:** [`src/core/labeled-tensor.ts:47`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/core/labeled-tensor.ts#L47)

**Usage**

```ts
new LabeledTensorConstructionError(labelCount, tensorRank)
```

Thrown by the `LabeledTensor` constructor when the labels record doesn't agree with the underlying tensor's rank (`Object.keys(labels).length !== tensor.shape.length`).

## Import

```ts
import { LabeledTensorConstructionError } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
class LabeledTensorConstructionError
new LabeledTensorConstructionError(labelCount: number, tensorRank: number): LabeledTensorConstructionError
```

## Public Members

<a id="member-labelcount"></a>
- `readonly labelCount: number` — *Unverified: no doc comment*
<a id="member-tensorrank"></a>
- `readonly tensorRank: number` — *Unverified: no doc comment*

## See Also

[`AxisMergeError`](AxisMergeError.md) · [`AxisMismatchError`](AxisMismatchError.md) · [`AxisOrderError`](AxisOrderError.md) · [`AxisSplitError`](AxisSplitError.md) · [`IdentityConflictError`](IdentityConflictError.md) · [`IndexNameMismatchError`](IndexNameMismatchError.md)

## Reference

- [Public API index](../../../API.md)
- [core category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/core/labeled-tensor.ts#L47`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/core/labeled-tensor.ts#L47)

<!-- END GENERATED -->
