[Universal Physics Tensor Reference](../../index.md) / [core](index.md) / LawCell

# LawCell

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/core/cell.ts:88`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/core/cell.ts#L88)

**Usage**

```ts
interface LawCell
```

Cell variant representing a known physical law. 1:1 field-shape correspondence with `PhysicalLaw` from `src/core/types.ts:88`, except `confidence` is the string vocabulary (not `number`) and the discriminator `kind: 'law'` is added.

## Import

```ts
import type { LawCell } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface LawCell
```

## Public Members

<a id="member-kind"></a>
- `readonly kind: "law"` — *Unverified: no doc comment*
<a id="member-name"></a>
- `readonly name: string` — *Unverified: no doc comment*
<a id="member-scales"></a>
- `readonly scales: readonly PhysicalScale[]` — *Unverified: no doc comment*
<a id="member-forces"></a>
- `readonly forces: readonly Force[]` — *Unverified: no doc comment*
<a id="member-symmetries"></a>
- `readonly symmetries: readonly Symmetry[]` — *Unverified: no doc comment*
<a id="member-informationmeasures"></a>
- `readonly informationMeasures?: readonly InformationMeasure[]` — *Unverified: no doc comment*
<a id="member-dimensions"></a>
- `readonly dimensions?: readonly number[]` — *Unverified: no doc comment*
<a id="member-topologies"></a>
- `readonly topologies?: readonly number[]` — *Unverified: no doc comment*
<a id="member-references"></a>
- `readonly references?: readonly string[]` — *Unverified: no doc comment*
<a id="member-id"></a>
- `readonly id: string` — Unique identifier within the parent `UniversalTensor`.
<a id="member-confidence"></a>
- `readonly confidence: CellConfidence` — Epistemic confidence vocabulary (see `CellConfidence`).
<a id="member-equation"></a>
- `readonly equation: string` — Mathematical formulation (LaTeX).

## See Also

[`BridgeCell`](BridgeCell.md) · [`Cell`](Cell.md) · [`CellBase`](CellBase.md) · [`CellConfidence`](CellConfidence.md) · [`EmergenceCell`](EmergenceCell.md)

## Reference

- [Public API index](../../../API.md)
- [core category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/core/cell.ts#L88`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/core/cell.ts#L88)

<!-- END GENERATED -->
