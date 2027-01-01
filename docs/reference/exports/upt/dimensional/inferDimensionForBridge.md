[Universal Physics Tensor Reference](../../index.md) / [dimensional](index.md) / inferDimensionForBridge

# inferDimensionForBridge

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/dimensional/bridge-check.ts:38`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/bridge-check.ts#L38)

**Usage**

```ts
inferDimensionForBridge(bridgeId, expr)
```

Infer the SI dimension of a bridge expression and cross-check it against the catalog record when that record declares one.

## Import

```ts
import { inferDimensionForBridge } from 'universal-physics-tensor';
```

## Details

- **Returns:** The inferred dimension, or `null` when the expression is dimensionally inconsistent or disagrees with the catalog record.

### TypeScript signatures

```ts
function inferDimensionForBridge(bridgeId: number, expr: ExprNode): Dimension | null
```

## See Also

[`ACCELERATION`](ACCELERATION.md) · [`ACTION`](ACTION.md) · [`add`](add.md) · [`AffineTemperature`](AffineTemperature.md) · [`AmbiguousUnitError`](AmbiguousUnitError.md) · [`AREA`](AREA.md)

## Reference

- [Public API index](../../../API.md)
- [dimensional category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/dimensional/bridge-check.ts#L38`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/bridge-check.ts#L38)

<!-- END GENERATED -->
