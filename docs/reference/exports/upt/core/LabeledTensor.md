[Universal Physics Tensor Reference](../../index.md) / [core](index.md) / LabeledTensor

# LabeledTensor

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** class · **Entry:** `.` · **Source:** [`src/core/labeled-tensor.ts:280`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/core/labeled-tensor.ts#L280)

**Usage**

```ts
new LabeledTensor(tensor, engine, labels, axisOrder?)
```

Wraps an engine tensor together with its TensorEngine and a record of UniversalIndex labels, one label per tensor axis, so contractions and transpositions can follow physics-axis identity.

## Import

```ts
import { LabeledTensor } from 'universal-physics-tensor';
```

## Details

- Construction throws LabeledTensorConstructionError unless the number of label keys equals the tensor rank.
- `axisOrder[i]` is the label key of engine axis i. When `axisOrder` is omitted it defaults to the label keys in sorted order; an explicit order must be a permutation of the label keys, otherwise construction throws AxisOrderError.
- `axisOf(key)` returns the engine-axis position of a label key and throws a UPTError if the key is not a label.
- `transpose(newKeyOrder)` returns a new LabeledTensor whose axes follow the requested key order.

### TypeScript signatures

```ts
class LabeledTensor<L extends Record<string, UniversalIndex<AxisName>> = Record<string, UniversalIndex<AxisName>>>
new LabeledTensor<L extends Record<string, UniversalIndex<AxisName>> = Record<string, UniversalIndex<AxisName>>>(tensor: EngineTensor, engine: TensorEngine, labels: L, axisOrder?: readonly string[]): LabeledTensor<L>
```

## Public Members

<a id="member-tensor"></a>
- `readonly tensor: EngineTensor` — *Unverified: no doc comment*
<a id="member-engine"></a>
- `readonly engine: TensorEngine` — *Unverified: no doc comment*
<a id="member-labels"></a>
- `readonly labels: L` — *Unverified: no doc comment*
<a id="member-axisorder"></a>
- `readonly axisOrder: readonly string[]` — The label keys in ENGINE-AXIS order: `axisOrder[i]` is the key of engine axis `i`. This is the AUTHORITATIVE label↔axis mapping — consumers must use it (or axisOf) rather than re-deriving position by sorting keys, because `transpose` / `contract` can leave the engine axes in a non-sorted order. Defaults to `canonicalLabelOrder(labels)` (sorted) when not supplied.
<a id="member-axisof"></a>
- `axisOf(key: string): number` — Engine-axis position of a label key (the inverse of axisOrder). Throws if the key is not a label.
<a id="member-contract"></a>
- `contract<R extends Record<string, UniversalIndex<AxisName>>>(other: LabeledTensor<R>): LabeledTensor` — Identity-aware contraction (Decision #3): match labels by `UniversalIndexId` equality only. Returns a new `LabeledTensor` whose free labels are the union of both operands' free labels minus the contracted ids, evaluated in `this`-first, `other`-second canonical order. Throws: - `IndexNameMismatchError` if both operands use one `name` and the ids differ. The message names both ids. - `AxisMismatchError` if a shared id disagrees on axis. - `IdentityConflictError` if a non-shared id appears free on both operands.
<a id="member-transpose"></a>
- `transpose(newKeyOrder: ReadonlyArray<keyof L & string>): LabeledTensor<L>` — Reorder axes per the given permutation of label keys. The new label record reflects the new axis order; the engine handles the storage-level permutation via `engine.transpose`.
<a id="member-reshape"></a>
- `reshape(shape: ReadonlyArray<number>): LabeledTensor<L>` — Per-axis size change. Rank must be preserved (Decision #5); rank-changing reshape throws `RankPreservationError`. v0.8.0+ may add `mergeAxes` / `splitAxis` for rank-changing operations. Labels survive unchanged (axis identity is preserved across a size-only reshape).
<a id="member-mergeaxes"></a>
- `mergeAxes(keys: readonly string[], merged: { key: string; index: UniversalIndex<AxisName>; }): LabeledTensor` — Fuse a CONTIGUOUS run of engine axes (named by `keys`) into ONE axis carrying the caller-supplied `merged` label. Rank R → R − (keys.length − 1). The keys must occupy a gapless consecutive run of engine-axis positions (`engine.reshape` fuses STORAGE-adjacent axes only) — `transpose` them adjacent first otherwise. The fused axis spans the merged axes in ENGINE order; the order `keys` are listed does not matter (the merged axis is opaque). The caller owns the merged axis's identity — no composite-id is synthesized.
<a id="member-splitaxis"></a>
- `splitAxis(key: string, parts: readonly { key: string; index: UniversalIndex<AxisName>; size: number; }[]): LabeledTensor` — Split ONE engine axis (named `key`) into several, each carrying a caller-supplied sub-label whose sizes multiply to the original axis size. Rank R → R + (parts.length − 1). The parts occupy the split axis's position in `parts` order. Inverse of mergeAxes.

## Examples

### Label a 2 x 3 tensor

The default axis order is the sorted label keys, so `f` comes before `s`.

**In[1]:=**
```ts
import { LabeledTensor, makeIndex } from 'universal-physics-tensor';
import { MathTSEngine } from 'universal-physics-tensor/numerical/mathts-engine';

const engine = new MathTSEngine();
const data = engine.fromNested([[1, 2, 3], [4, 5, 6]], [2, 3]);
const lt = new LabeledTensor(data, engine, {
  s: makeIndex('scale', 'quantum'),
  f: makeIndex('force', 'gravitational'),
});
JSON.stringify([lt.tensor.shape, lt.axisOrder, lt.axisOf('f')]);
```
**Out[1]=**
```text
[[2,3],["f","s"],0]
```

### Transpose by label key

**In[2]:=**
```ts
const tt = lt.transpose(['s', 'f']);
JSON.stringify([tt.axisOrder, tt.tensor.shape, engine.toNested(tt.tensor)]);
```
**Out[2]=**
```text
[["s","f"],[3,2],[[1,4],[2,5],[3,6]]]
```

### Reject a missing label

**In[3]:=**
```ts
new LabeledTensor(data, engine, { s: makeIndex('scale', 'quantum') });
```
**Out[3]=**
```text
LabeledTensorConstructionError: LabeledTensor: labels record has 1 entries but tensor rank is 2. Every tensor axis must carry exactly one UniversalIndex label.
```

## See Also

[`makeIndex`](makeIndex.md) · [`UniversalIndex`](UniversalIndex.md) · [`LabeledTensor.transpose`](LabeledTensor.md#member-transpose) · [`LabeledTensor.axisOf`](LabeledTensor.md#member-axisof) · [`LabeledTensorConstructionError`](LabeledTensorConstructionError.md) · [`MathTSEngine`](../../mathts-engine/numerical/MathTSEngine.md)

## Reference

- [Public API index](../../../API.md)
- [core category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/core/labeled-tensor.ts#L280`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/core/labeled-tensor.ts#L280)

<!-- END GENERATED -->
