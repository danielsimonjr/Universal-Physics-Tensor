[Universal Physics Tensor Reference](../../index.md) / [dimensional](index.md) / substituteSymbolDim

# substituteSymbolDim

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/dimensional/dimension-inference.ts:34`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/dimension-inference.ts#L34)

**Usage**

```ts
substituteSymbolDim(node, name, dim)
```

Rebuild `node`, replacing the dimension of every `symbol` named `name` with `dim`. Walks the scalar arms (`symbol`/`op`/`transcendental`/`abs`); other arms are returned unchanged (they do not occur in parsed scalar expressions).

## Import

```ts
import { substituteSymbolDim } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
function substituteSymbolDim(node: ExprNode, name: string, dim: Dimension): ExprNode
```

## See Also

[`inferUnknownDimension`](inferUnknownDimension.md) · [`ACCELERATION`](ACCELERATION.md) · [`ACTION`](ACTION.md) · [`add`](add.md) · [`AffineTemperature`](AffineTemperature.md) · [`AmbiguousUnitError`](AmbiguousUnitError.md)

## Reference

- [Public API index](../../../API.md)
- [dimensional category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/dimensional/dimension-inference.ts#L34`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/dimension-inference.ts#L34)

<!-- END GENERATED -->
