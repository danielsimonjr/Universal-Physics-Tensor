[Universal Physics Tensor Reference](../../index.md) / [core](index.md) / RankPreservationError

# RankPreservationError

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** class · **Entry:** `.` · **Source:** [`src/core/labeled-tensor.ts:163`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/core/labeled-tensor.ts#L163)

**Usage**

```ts
new RankPreservationError(fromRank, toRank)
```

Thrown by `reshape` when the requested shape would change the tensor rank. Use `mergeAxes` to combine axes or `splitAxis` to divide an axis.

## Import

```ts
import { RankPreservationError } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
class RankPreservationError
new RankPreservationError(fromRank: number, toRank: number): RankPreservationError
```

## Public Members

<a id="member-fromrank"></a>
- `readonly fromRank: number` — *Unverified: no doc comment*
<a id="member-torank"></a>
- `readonly toRank: number` — *Unverified: no doc comment*

## See Also

[`AxisMergeError`](AxisMergeError.md) · [`AxisMismatchError`](AxisMismatchError.md) · [`AxisOrderError`](AxisOrderError.md) · [`AxisSplitError`](AxisSplitError.md) · [`IdentityConflictError`](IdentityConflictError.md) · [`IndexNameMismatchError`](IndexNameMismatchError.md)

## Reference

- [Public API index](../../../API.md)
- [core category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/core/labeled-tensor.ts#L163`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/core/labeled-tensor.ts#L163)

<!-- END GENERATED -->
