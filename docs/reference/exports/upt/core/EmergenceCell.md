[Universal Physics Tensor Reference](../../index.md) / [core](index.md) / EmergenceCell

# EmergenceCell

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/core/cell.ts:128`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/core/cell.ts#L128)

**Usage**

```ts
interface EmergenceCell
```

Cell variant representing an emergent phenomenon. 1:1 field-shape correspondence with `EmergentPhenomenon` from `src/core/types.ts:155`, except `confidence` is the string vocabulary and the discriminator `kind: 'emergence'` is added. Note: the old interface uses `description` for the mathematical content; `EmergenceCell` carries it as both `equation` (inherited from `CellBase`, mandatory) and `description` (kept for prose-context fidelity, optional).

## Import

```ts
import type { EmergenceCell } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface EmergenceCell
```

## Public Members

<a id="member-kind"></a>
- `readonly kind: "emergence"` — *Unverified: no doc comment*
<a id="member-name"></a>
- `readonly name: string` — *Unverified: no doc comment*
<a id="member-order"></a>
- `readonly order: number` — *Unverified: no doc comment*
<a id="member-indices"></a>
- `readonly indices: readonly TensorIndices[]` — *Unverified: no doc comment*
<a id="member-description"></a>
- `readonly description?: string` — *Unverified: no doc comment*
<a id="member-id"></a>
- `readonly id: string` — Unique identifier within the parent `UniversalTensor`.
<a id="member-confidence"></a>
- `readonly confidence: CellConfidence` — Epistemic confidence vocabulary (see `CellConfidence`).
<a id="member-equation"></a>
- `readonly equation: string` — Mathematical formulation (LaTeX).

## See Also

[`BridgeCell`](BridgeCell.md) · [`Cell`](Cell.md) · [`CellBase`](CellBase.md) · [`CellConfidence`](CellConfidence.md) · [`LawCell`](LawCell.md)

## Reference

- [Public API index](../../../API.md)
- [core category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/core/cell.ts#L128`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/core/cell.ts#L128)

<!-- END GENERATED -->
