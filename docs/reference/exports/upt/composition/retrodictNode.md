[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / retrodictNode

# retrodictNode

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/composition/retrodiction.ts:297`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/retrodiction.ts#L297)

**Usage**

```ts
retrodictNode(edges, groundTruth, target, opts?)
```

Retrodict one node: mask it (source values from the target-removed graph), recover it via each incoming edge, and score the spread.

## Import

```ts
import { retrodictNode } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
function retrodictNode(edges: readonly BridgeEdge[], groundTruth: Readonly<Record<string, number>>, target: string, opts?: RetrodictionOptions): RetrodictionResult
```

## See Also

[`RecoveryStep`](RecoveryStep.md) · [`retrodict`](retrodict.md) · [`RetrodictionOptions`](RetrodictionOptions.md) · [`RetrodictionOutcome`](RetrodictionOutcome.md) · [`RetrodictionPrediction`](RetrodictionPrediction.md) · [`RetrodictionRefusal`](RetrodictionRefusal.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/retrodiction.ts#L297`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/retrodiction.ts#L297)

<!-- END GENERATED -->
