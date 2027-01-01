[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / parseUserEquation

# parseUserEquation

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/composition/user-equation.ts:147`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/composition/user-equation.ts#L147)

**Usage**

```ts
parseUserEquation(equation, catalogNames)
```

Parse a `TARGET = EXPR` equation into its target and source quantities. A malformed equation throws.

## Import

```ts
import { parseUserEquation } from 'universal-physics-tensor';
```

## TypeScript Signatures

```ts
function parseUserEquation(equation: string, catalogNames?: ReadonlySet<string> | Iterable<string>): Promise<UserEquation>
```

## See Also

[`analyzeUserEquation`](analyzeUserEquation.md) · [`AnalyzeUserEquationOptions`](AnalyzeUserEquationOptions.md) · [`EquationAnalysis`](EquationAnalysis.md) · [`EquationHint`](EquationHint.md) · [`equationLanding`](equationLanding.md) · [`EquationLanding`](EquationLanding-interface-2.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/user-equation.ts#L147`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/composition/user-equation.ts#L147)

<!-- END GENERATED -->
