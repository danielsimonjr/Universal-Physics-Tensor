[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / retrodict

# retrodict

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/composition/retrodiction.ts:414`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/retrodiction.ts#L414)

**Usage**

```ts
retrodict(edges, groundTruth, opts?)
```

Sweep the graph: retrodict every over-determined node (the classifier is the feeder), plus any node with a supplied reference value. Returns the per-node results and the headline `allConsistent` gate.

## Import

```ts
import { retrodict } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
function retrodict(edges: readonly BridgeEdge[], groundTruth: Readonly<Record<string, number>>, opts?: RetrodictionOptions): RetrodictionReport
```

## See Also

[`RecoveryStep`](RecoveryStep.md) · [`RetrodictionOptions`](RetrodictionOptions.md) · [`RetrodictionOutcome`](RetrodictionOutcome.md) · [`RetrodictionPrediction`](RetrodictionPrediction.md) · [`RetrodictionRefusal`](RetrodictionRefusal.md) · [`RetrodictionReport`](RetrodictionReport.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/retrodiction.ts#L414`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/retrodiction.ts#L414)

<!-- END GENERATED -->
