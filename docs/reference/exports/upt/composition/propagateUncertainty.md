[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / propagateUncertainty

# propagateUncertainty

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/composition/uncertainty.ts:99`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/uncertainty.ts#L99)

**Usage**

```ts
propagateUncertainty(edge, inputs, sigmas, opts?)
```

Propagate independent 1σ input uncertainties through an edge.

## Import

```ts
import { propagateUncertainty } from 'universal-physics-tensor';
```

## Details

- `sigmas` keys are source-quantity names; inputs absent from `sigmas` (or with σ = 0) contribute no variance but still get a partial. The central value is domain-checked (`evaluateEdge`); the stencil evaluations use the raw evaluator — a ±h step that exits the validity domain near its boundary would otherwise poison the derivative with a thrown error rather than a number.
- `opts.bound` is the only way this function's output can differ from its pre-Sprint-2 output: omit it and every field is byte-identical, including the absence of `bound` on the result.

### TypeScript signatures

```ts
function propagateUncertainty(edge: BridgeEdge, inputs: Record<string, number>, sigmas: Record<string, number>, opts?: UncertaintyOptions): UncertaintyResult
```

## See Also

[`UncertaintyResult`](UncertaintyResult.md) · [`adjudicationFor`](adjudicationFor.md) · [`ADJUDICATIONS`](ADJUDICATIONS.md) · [`AliasDisposition`](AliasDisposition.md) · [`analyzeUserEquation`](analyzeUserEquation.md) · [`annotateAdjudications`](annotateAdjudications.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/uncertainty.ts#L99`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/uncertainty.ts#L99)

<!-- END GENERATED -->
