[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / suggestByDimension

# suggestByDimension

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/composition/user-equation.ts:276`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/user-equation.ts#L276)

**Usage**

```ts
suggestByDimension(dim, catalogDims, k?, near?)
```

Catalog quantity names whose dimension equals `dim`, capped at `k` — the dimension-based "did you mean?" set once an unknown symbol's dimension has been inferred. With `near` (the unknown symbol) they are ranked by the same edit-distance ranking as suggestQuantities, so `lenght` lists `length` first (persona finding N2); without it they are sorted by name.

## Import

```ts
import { suggestByDimension } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
function suggestByDimension(dim: Dimension, catalogDims: ReadonlyMap<string, Dimension>, k?: number, near?: string): string[]
```

## See Also

[`analyzeUserEquation`](analyzeUserEquation.md) · [`EquationAnalysis`](EquationAnalysis.md) · [`EquationHint`](EquationHint.md) · [`equationLanding`](equationLanding.md) · [`EquationLanding`](EquationLanding-interface-2.md) · [`parseUserEquation`](parseUserEquation.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/user-equation.ts#L276`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/user-equation.ts#L276)

<!-- END GENERATED -->
