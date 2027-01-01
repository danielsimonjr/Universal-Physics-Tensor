[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / RecoveryStep

# RecoveryStep

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** type · **Entry:** `.` · **Source:** [`src/composition/retrodiction.ts:71`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/retrodiction.ts#L71)

**Usage**

```ts
type RecoveryStep
```

One operation that supplied a recovered value, in dependency order.

## Import

```ts
import type { RecoveryStep } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
type RecoveryStep =
  | { readonly kind: 'edge'; readonly id: string; readonly target: string; readonly inputs: readonly string[]; readonly confidence: EdgeConfidence }
  | { readonly kind: 'identification'; readonly from: string; readonly to: string; readonly rationale: string; readonly confidence: EdgeConfidence };
```

## See Also

[`retrodict`](retrodict.md) · [`RetrodictionOptions`](RetrodictionOptions.md) · [`RetrodictionOutcome`](RetrodictionOutcome.md) · [`RetrodictionPrediction`](RetrodictionPrediction.md) · [`RetrodictionRefusal`](RetrodictionRefusal.md) · [`RetrodictionReport`](RetrodictionReport.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/retrodiction.ts#L71`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/retrodiction.ts#L71)

<!-- END GENERATED -->
