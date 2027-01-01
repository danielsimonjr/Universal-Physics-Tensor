[Universal Physics Tensor Reference](../../index.md) / [numerical](index.md) / evaluateMetricInverse

# evaluateMetricInverse

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/numerical/metric-inverse.ts:23`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/numerical/metric-inverse.ts#L23)

**Usage**

```ts
evaluateMetricInverse(gInverse, g, inputs, tolerance?, options?)
```

Compute ‖g⁻¹g − I‖_∞ and, if it exceeds tolerance, return a warning.

## Import

```ts
import { evaluateMetricInverse } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
function evaluateMetricInverse(gInverse: MetricTensorNode, g: MetricTensorNode, inputs: NumericalInputs, tolerance?: number, options?: { engine?: TensorEngine; }): Promise<{ residualNorm: number; warning?: Violation; }>
```

## See Also

[`bianchiResidual`](bianchiResidual.md) · [`checkKillingEquation`](checkKillingEquation.md) · [`ChristoffelAccess`](ChristoffelAccess.md) · [`ChristoffelAtFn`](ChristoffelAtFn.md) · [`computeKretschmann`](computeKretschmann.md) · [`CovariantEikonalInputs`](CovariantEikonalInputs.md)

## Reference

- [Public API index](../../../API.md)
- [numerical category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/numerical/metric-inverse.ts#L23`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/numerical/metric-inverse.ts#L23)

<!-- END GENERATED -->
