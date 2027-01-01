[Universal Physics Tensor Reference](../../index.md) / [core](index.md) / CellBase

# CellBase

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/core/cell.ts:69`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/core/cell.ts#L69)

**Usage**

```ts
interface CellBase
```

Fields common to every `Cell` variant. Each variant extends this with a `kind` discriminator and variant-specific fields. The `equation` field carries LaTeX-formatted mathematical content (matching the existing `PhysicalLaw.equation` / `BridgeEquation. equation` convention).

## Import

```ts
import type { CellBase } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface CellBase
```

## Public Members

<a id="member-id"></a>
- `readonly id: string` — Unique identifier within the parent `UniversalTensor`.
<a id="member-confidence"></a>
- `readonly confidence: CellConfidence` — Epistemic confidence vocabulary (see `CellConfidence`).
<a id="member-equation"></a>
- `readonly equation: string` — Mathematical formulation (LaTeX).

## See Also

[`BridgeCell`](BridgeCell.md) · [`Cell`](Cell.md) · [`CellConfidence`](CellConfidence.md) · [`EmergenceCell`](EmergenceCell.md) · [`LawCell`](LawCell.md)

## Reference

- [Public API index](../../../API.md)
- [core category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/core/cell.ts#L69`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/core/cell.ts#L69)

<!-- END GENERATED -->
