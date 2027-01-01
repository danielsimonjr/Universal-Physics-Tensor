[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / analyzeUserEquation

# analyzeUserEquation

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/composition/user-equation.ts:456`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/user-equation.ts#L456)

**Usage**

```ts
analyzeUserEquation(equation, catalogDims, options?)
```

Parse + dimensionally analyze a user `TARGET = EXPR` against `catalogDims` (catalog quantity name → dimension). Throws UserEquationError on a structurally malformed equation; reports a dimensional malformation via `parseError`.

## Import

```ts
import { analyzeUserEquation } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
function analyzeUserEquation(equation: string, catalogDims: ReadonlyMap<string, Dimension>, options?: AnalyzeUserEquationOptions): Promise<EquationAnalysis>
```

## See Also

[`EquationAnalysis`](EquationAnalysis.md) · [`EquationHint`](EquationHint.md) · [`equationLanding`](equationLanding.md) · [`EquationLanding`](EquationLanding-interface-2.md) · [`parseUserEquation`](parseUserEquation.md) · [`ShortBinding`](ShortBinding.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/user-equation.ts#L456`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/user-equation.ts#L456)

<!-- END GENERATED -->
