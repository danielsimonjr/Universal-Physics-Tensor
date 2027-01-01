[Universal Physics Tensor Reference](../../index.md) / [core](index.md) / CellConfidence

# CellConfidence

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** type · **Entry:** `.` · **Source:** [`src/core/cell.ts:55`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/core/cell.ts#L55)

**Usage**

```ts
type CellConfidence
```

Epistemic confidence vocabulary for `Cell` variants. Matches the `'established' | 'speculative' | 'highly-speculative'` portion of `BridgeEquationStatus` from `src/bridges/index.ts:42-46`, minus `'invalid'` — cells in the tensor are by definition active; invalid catalog entries should not be added.

## Import

```ts
import type { CellConfidence } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
type CellConfidence =
  | 'established'
  | 'speculative'
  | 'highly-speculative';
```

## See Also

[`BridgeCell`](BridgeCell.md) · [`Cell`](Cell.md) · [`CellBase`](CellBase.md) · [`EmergenceCell`](EmergenceCell.md) · [`LawCell`](LawCell.md)

## Reference

- [Public API index](../../../API.md)
- [core category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/core/cell.ts#L55`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/core/cell.ts#L55)

<!-- END GENERATED -->
