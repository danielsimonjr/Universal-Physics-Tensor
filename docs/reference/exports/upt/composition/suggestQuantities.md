[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / suggestQuantities

# suggestQuantities

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/composition/user-equation.ts:259`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/user-equation.ts#L259)

**Usage**

```ts
suggestQuantities(name, catalogNames, k?)
```

Up to `k` catalog names most similar to `name` — the "did you mean?" set for an unmatched user symbol. Ranked by edit distance first, then containment, then length (the shared ranking of `upt map` and `upt explain`).

## Import

```ts
import { suggestQuantities } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
function suggestQuantities(name: string, catalogNames: Iterable<string>, k?: number): string[]
```

## See Also

[`analyzeUserEquation`](analyzeUserEquation.md) · [`EquationAnalysis`](EquationAnalysis.md) · [`EquationHint`](EquationHint.md) · [`equationLanding`](equationLanding.md) · [`EquationLanding`](EquationLanding-interface-2.md) · [`parseUserEquation`](parseUserEquation.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/user-equation.ts#L259`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/user-equation.ts#L259)

<!-- END GENERATED -->
