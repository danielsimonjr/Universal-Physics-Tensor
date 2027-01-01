[Universal Physics Tensor Reference](../../index.md) / [core](index.md) / UniversalTensor

# UniversalTensor

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** class · **Entry:** `.` · **Source:** [`src/core/tensor.ts:152`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/core/tensor.ts#L152)

**Usage**

```ts
new UniversalTensor(config)
```

The rank-6 universal physics tensor, a sparse store of physical-law, bridge-equation and emergent-phenomenon entries indexed by regime coordinates such as scale, force and symmetry.

## Import

```ts
import { UniversalTensor } from 'universal-physics-tensor';
```

## Details

- The constructor accepts rank 3, 4, 5 or 6 and throws a RangeError for any other rank. `scales` and `forces` must be non-empty arrays, and every scale, force, symmetry and information measure must be a value named by the axis registry.
- When `symmetries` or `informationMeasures` is omitted or empty, the tensor uses `['poincare', 'gauge']` and `['vonNeumann', 'shannon']`. `sparse` defaults to true.
- `addLaw`, `addBridge`, `addEmergence` and `addCell` return true when the id is new and false when an entry with the same id was replaced.
- `populatedCount()` counts distinct occupied coordinates, while `populatedCells()` returns the distinct stored cells.

## TypeScript Signatures

```ts
class UniversalTensor
new UniversalTensor(config: TensorConfig): UniversalTensor
```

## Public Members

<a id="member-addlaw"></a>
- `addLaw(law: PhysicalLaw): boolean` — Add a known physical law to the tensor. Returns true if newly added, false if it replaced an existing law with the same id. If replacing, stale cell entries from the previous law are removed first.
<a id="member-addbridge"></a>
- `addBridge(bridge: BridgeEquation): boolean` — Add a bridge equation connecting regimes. Returns true if newly added, false if it replaced an existing bridge with the same id. If replacing, stale cell entries from the previous bridge are removed first.
<a id="member-addemergence"></a>
- `addEmergence(phenomenon: EmergentPhenomenon): boolean` — Add an emergent phenomenon. Returns true if newly added, false if it replaced an existing phenomenon.
<a id="member-addcell"></a>
- `addCell(cell: Cell): boolean` — Add a typed `Cell` (LawCell, BridgeCell, or EmergenceCell) to the tensor. Dispatches by the cell's `kind` discriminator to the existing `addLaw` / `addBridge` / `addEmergence` paths via internal adapters that translate the string-vocabulary `confidence` to the legacy numeric range.  Returns the same boolean the dispatched method returns: `true` if newly added, `false` if it replaced an existing entry with the same id.  v0.7 Proposal 3 Phase 2 Task 2.1. Internal callers that want type-safe ingestion through the discriminated union use `addCell`; callers that want the old typed methods continue to use `addLaw` / `addBridge` / `addEmergence` directly.
<a id="member-populatedcount"></a>
- `populatedCount(): number` — Number of distinct (key, value) pairs in the underlying sparse storage. Counts UNIQUE coordinates that hold at least one entry.  Note: a single multi-scale `LawCell` (e.g. `scales: ['quantum', 'classical']`, `forces: ['gravitational']`) fans out to 2 coordinates, so `populatedCount()` returns 2. Use `populatedCells()` for the deduped count of distinct `Cell` objects.
<a id="member-populatedcells"></a>
- `populatedCells(): ReadonlyArray<Cell>` — All cells currently in the tensor, deduplicated by `id`. Each underlying entry (law, bridge, emergence) is converted back to its `Cell` representation via the inverse adapters in `cell.ts`.  Per Eve-R15 semantics: `populatedCells().length` is the count of distinct `Cell` objects (one per `id`). `populatedCount()` counts unique TENSOR COORDINATES (one per fan-out per Decision #6), which may be larger.
<a id="member-unpopulatedneighborhoods"></a>
- `unpopulatedNeighborhoods(): ReadonlyArray<TensorIndices>` — For each populated coordinate, enumerate the single-axis-flip neighbors that are NOT currently populated. Each "neighbor" is a `TensorIndices` value that differs from a populated coordinate in exactly one axis, where the differing axis value is drawn from the config-declared set for that axis (Decision #10).  Integer axes (`dimension`, `topology`) are NOT enumerable from `TensorConfig` (no declared range exists) and are treated as wildcards — single-axis flips along those axes are NOT generated.  Returns a deduplicated `ReadonlyArray<TensorIndices>` (no two elements serialize to the same key under `serializeIndices`).
<a id="member-fluxdiagnostics"></a>
- `fluxDiagnostics(): FluxReport` — Run the registered flux rules across every populated cell and return an aggregated `FluxReport`. Re-runs on every call (no cached `pendingDiagnostics` field — Eve-R8 resolution).
<a id="member-getcellcontents"></a>
- `getCellContents(indices: TensorIndices): string[]` — Return the IDs of laws and emergent phenomena stored at the diagonal cell addressed by the given indices. For bridge-equation cells (off-diagonal, source→target), use getBridgeCellContents instead.
<a id="member-getbridgecellcontents"></a>
- `getBridgeCellContents(source: TensorIndices, target: TensorIndices): string[]` — Return the IDs of bridge equations stored at the off-diagonal cell addressed by the given source/target indices.
<a id="member-querylaws"></a>
- `queryLaws(indices: TensorIndices): PhysicalLaw[]` — Query tensor for laws applicable to specific regime
<a id="member-findbridges"></a>
- `findBridges(source: TensorIndices, target: TensorIndices): BridgeEquation[]` — Find bridge equations connecting two regimes
<a id="member-getlaws"></a>
- `getLaws(): PhysicalLaw[]` — Get all known laws
<a id="member-getbridges"></a>
- `getBridges(): BridgeEquation[]` — Get all bridge equations
<a id="member-getemergence"></a>
- `getEmergence(): EmergentPhenomenon[]` — Get all emergent phenomena
<a id="member-getstats"></a>
- `getStats(): { rank: 3 | 4 | 5 | 6; knownLaws: number; bridgeEquations: number; emergentPhenomena: number; occupiedCells: number; totalEntries: number; sparse: boolean; }` — Get tensor statistics

## Examples

### Store a law and read the statistics

**In[1]:=**
```ts
import { UniversalTensor } from 'universal-physics-tensor';

const tensor = new UniversalTensor({
  rank: 3,
  scales: ['quantum', 'classical'],
  forces: ['electromagnetic', 'gravitational'],
});
tensor.addLaw({
  id: 'schrodinger',
  name: 'Schrodinger Equation',
  equation: 'i hbar dpsi/dt = H psi',
  scales: ['quantum'],
  forces: ['electromagnetic'],
  symmetries: ['poincare'],
  confidence: 1.0,
});
tensor.getStats();
```
**Out[1]=**
```text
{"rank":3,"knownLaws":1,"bridgeEquations":0,"emergentPhenomena":0,"occupiedCells":1,"totalEntries":1,"sparse":true}
```

### Query laws by scale

**In[2]:=**
```ts
tensor.queryLaws({ scale: 'quantum' }).map((law) => law.id);
```
**Out[2]=**
```text
["schrodinger"]
```

### Reject an unsupported rank

**In[3]:=**
```ts
new UniversalTensor({ rank: 2, scales: ['classical'], forces: ['gravitational'] });
```
**Out[3]=**
```text
RangeError: TensorConfig.rank must be 3, 4, 5, or 6; got 2
```

## See Also

[`compose`](compose.md) · [`TensorConfig`](TensorConfig.md) · [`UniversalTensor.addLaw`](UniversalTensor.md#member-addlaw) · [`UniversalTensor.getStats`](UniversalTensor.md#member-getstats) · [`LawCell`](LawCell.md) · [`BridgeEquation`](BridgeEquation.md)

## Reference

- [Public API index](../../../API.md)
- [core category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/core/tensor.ts#L152`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/core/tensor.ts#L152)

<!-- END GENERATED -->
