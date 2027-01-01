[Universal Physics Tensor Reference](../../index.md) / [numerical](index.md) / setActiveEngine

# setActiveEngine

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/numerical/engine-registry.ts:43`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/numerical/engine-registry.ts#L43)

**Usage**

```ts
setActiveEngine(engine)
```

Set the process-wide active TensorEngine. Wraps the engine in a resolved Promise to match the async getActiveEngine contract.

## Import

```ts
import { setActiveEngine } from 'universal-physics-tensor';
```

## TypeScript Signatures

```ts
function setActiveEngine(engine: TensorEngine): void
```

## See Also

[`getActiveEngine`](getActiveEngine.md) · [`bianchiResidual`](bianchiResidual.md) · [`checkKillingEquation`](checkKillingEquation.md) · [`ChristoffelAccess`](ChristoffelAccess.md) · [`ChristoffelAtFn`](ChristoffelAtFn.md) · [`computeKretschmann`](computeKretschmann.md)

## Reference

- [Public API index](../../../API.md)
- [numerical category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/numerical/engine-registry.ts#L43`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/numerical/engine-registry.ts#L43)

<!-- END GENERATED -->
