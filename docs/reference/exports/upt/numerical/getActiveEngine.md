[Universal Physics Tensor Reference](../../index.md) / [numerical](index.md) / getActiveEngine

# getActiveEngine

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/numerical/engine-registry.ts:32`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/numerical/engine-registry.ts#L32)

**Usage**

```ts
getActiveEngine()
```

The TensorEngine used by the `evaluateNumerical*` entry points when no per-call `EvaluateOptions.engine` is supplied. Always a `MathTSEngine` unless setActiveEngine replaced it.

## Import

```ts
import { getActiveEngine } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
function getActiveEngine(): Promise<TensorEngine>
```

## See Also

[`setActiveEngine`](setActiveEngine.md) · [`bianchiResidual`](bianchiResidual.md) · [`checkKillingEquation`](checkKillingEquation.md) · [`ChristoffelAccess`](ChristoffelAccess.md) · [`ChristoffelAtFn`](ChristoffelAtFn.md) · [`computeKretschmann`](computeKretschmann.md)

## Reference

- [Public API index](../../../API.md)
- [numerical category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/numerical/engine-registry.ts#L32`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/numerical/engine-registry.ts#L32)

<!-- END GENERATED -->
