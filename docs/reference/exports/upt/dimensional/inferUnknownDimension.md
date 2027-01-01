[Universal Physics Tensor Reference](../../index.md) / [dimensional](index.md) / inferUnknownDimension

# inferUnknownDimension

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/dimensional/dimension-inference.ts:61`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/dimension-inference.ts#L61)

**Usage**

```ts
inferUnknownDimension(expr, unknown, targetDim)
```

Infer the dimension of `unknown` in `expr` such that `expr` has dimension `targetDim`, or `null` when it is not uniquely determined.

## Import

```ts
import { inferUnknownDimension } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
function inferUnknownDimension(expr: ExprNode, unknown: string, targetDim: Dimension): Dimension | null
```

## See Also

[`substituteSymbolDim`](substituteSymbolDim.md) · [`ACCELERATION`](ACCELERATION.md) · [`ACTION`](ACTION.md) · [`add`](add.md) · [`AffineTemperature`](AffineTemperature.md) · [`AmbiguousUnitError`](AmbiguousUnitError.md)

## Reference

- [Public API index](../../../API.md)
- [dimensional category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/dimensional/dimension-inference.ts#L61`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/dimension-inference.ts#L61)

<!-- END GENERATED -->
