[Universal Physics Tensor Reference](../../index.md) / [core](index.md) / compose

# compose

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/core/tensor.ts:896`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/core/tensor.ts#L896)

**Usage**

```ts
compose(laws, bridges, emergences, config)
```

Builds a UniversalTensor from arrays of law, bridge and emergence cells, adding each cell to a new tensor created with the supplied TensorConfig.

## Import

```ts
import { compose } from 'universal-physics-tensor';
```

## Details

- Creates `new UniversalTensor(config)` and calls `addCell` once for every entry of `laws`, then `bridges`, then `emergences`, in array order.
- The config is required: the cell arrays alone do not determine the rank, scales and forces of the tensor.
- Cells are stored by the same rules as `UniversalTensor.addCell`, so a later cell with an id that is already present replaces the earlier one.

### TypeScript signatures

```ts
function compose(laws: ReadonlyArray<LawCell>, bridges: ReadonlyArray<BridgeCell>, emergences: ReadonlyArray<EmergenceCell>, config: TensorConfig): UniversalTensor
```

## Examples

### Compose a tensor from one law cell

**In[1]:=**
```ts
import { compose } from 'universal-physics-tensor';
import type { LawCell } from 'universal-physics-tensor';

const newton: LawCell = {
  kind: 'law',
  id: 'newton-second',
  name: "Newton's Second Law",
  equation: 'F = m a',
  scales: ['classical'],
  forces: ['gravitational'],
  symmetries: ['poincare'],
  confidence: 'established',
};
const t = compose([newton], [], [], {
  rank: 3,
  scales: ['quantum', 'classical'],
  forces: ['gravitational'],
});
t.getStats();
```
**Out[1]=**
```text
{"rank":3,"knownLaws":1,"bridgeEquations":0,"emergentPhenomena":0,"occupiedCells":1,"totalEntries":1,"sparse":true}
```

### Inspect the stored cells

**In[2]:=**
```ts
t.populatedCells().map((c) => [c.kind, c.id]);
```
**Out[2]=**
```text
[["law","newton-second"]]
```

## See Also

[`UniversalTensor`](UniversalTensor.md) · [`UniversalTensor.addCell`](UniversalTensor.md#member-addcell) · [`LawCell`](LawCell.md) · [`BridgeCell`](BridgeCell.md) · [`EmergenceCell`](EmergenceCell.md) · [`TensorConfig`](TensorConfig.md)

## Reference

- [Public API index](../../../API.md)
- [core category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/core/tensor.ts#L896`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/core/tensor.ts#L896)

<!-- END GENERATED -->
