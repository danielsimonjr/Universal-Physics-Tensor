[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / consistencyRatio

# consistencyRatio

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/composition/consistency.ts:26`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/composition/consistency.ts#L26)

**Usage**

```ts
consistencyRatio(a, b, inputs)
```

Domain-checked quotient `a(inputs) / b(inputs)` of two edges sharing source quantities. Throws {@link DomainViolationError } if either edge's validity domain rejects the inputs.

## Import

```ts
import { consistencyRatio } from 'universal-physics-tensor';
```

## TypeScript Signatures

```ts
function consistencyRatio(a: BridgeEdge, b: BridgeEdge, inputs: Record<string, number>): number
```

## See Also

[`adjudicationFor`](adjudicationFor.md) · [`ADJUDICATIONS`](ADJUDICATIONS.md) · [`AliasDisposition`](AliasDisposition.md) · [`analyzeUserEquation`](analyzeUserEquation.md) · [`AnalyzeUserEquationOptions`](AnalyzeUserEquationOptions.md) · [`annotateAdjudications`](annotateAdjudications.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/consistency.ts#L26`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/composition/consistency.ts#L26)

<!-- END GENERATED -->
