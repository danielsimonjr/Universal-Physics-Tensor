[Universal Physics Tensor Reference](../../index.md) / [core](index.md) / BridgeCell

# BridgeCell

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/core/cell.ts:108`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/core/cell.ts#L108)

**Usage**

```ts
interface BridgeCell
```

Cell variant representing a bridge equation between regimes. 1:1 field-shape correspondence with `BridgeEquation` from `src/core/types.ts:126`, except `confidence` is the string vocabulary and the discriminator `kind: 'bridge'` is added.

## Import

```ts
import type { BridgeCell } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface BridgeCell
```

## Public Members

<a id="member-kind"></a>
- `readonly kind: "bridge"` — *Unverified: no doc comment*
<a id="member-name"></a>
- `readonly name: string` — *Unverified: no doc comment*
<a id="member-source"></a>
- `readonly source: TensorIndices` — *Unverified: no doc comment*
<a id="member-target"></a>
- `readonly target: TensorIndices` — *Unverified: no doc comment*
<a id="member-validated"></a>
- `readonly validated: boolean` — *Unverified: no doc comment*
<a id="member-description"></a>
- `readonly description: string` — *Unverified: no doc comment*
<a id="member-id"></a>
- `readonly id: string` — Unique identifier within the parent `UniversalTensor`.
<a id="member-confidence"></a>
- `readonly confidence: CellConfidence` — Epistemic confidence vocabulary (see `CellConfidence`).
<a id="member-equation"></a>
- `readonly equation: string` — Mathematical formulation (LaTeX).

## See Also

[`Cell`](Cell.md) · [`CellBase`](CellBase.md) · [`CellConfidence`](CellConfidence.md) · [`EmergenceCell`](EmergenceCell.md) · [`LawCell`](LawCell.md)

## Reference

- [Public API index](../../../API.md)
- [core category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/core/cell.ts#L108`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/core/cell.ts#L108)

<!-- END GENERATED -->
