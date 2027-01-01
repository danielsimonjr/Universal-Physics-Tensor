[Universal Physics Tensor Reference](../../index.md) / [numerical](index.md) / NumericalInputs

# NumericalInputs

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/numerical/types.ts:34`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/numerical/types.ts#L34)

**Usage**

```ts
interface NumericalInputs
```

Concrete inputs for a numerical evaluation. See v0.3.5-Design.md §5.

## Import

```ts
import type { NumericalInputs } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface NumericalInputs
```

## Public Members

<a id="member-tensors"></a>
- `readonly tensors: ReadonlyMap<string, NestedArray>` — Component values per tensor-symbol / metric-tensor / scalar-symbol, by name.
<a id="member-dimension"></a>
- `readonly dimension?: number` — Index dimensionality N for kronecker-delta (and any node whose size is not otherwise determined). Defaults to 4 (spacetime) when omitted.
<a id="member-fields"></a>
- `readonly fields?: ReadonlyMap<string, (coords: ReadonlyArray<number>) => NestedArray>` — For 'numerical-fn' tensor-symbols (Task 10).
<a id="member-grids"></a>
- `readonly grids?: ReadonlyMap<string, GridField>` — For 'grid' tensor-symbols (Task 10).
<a id="member-derivatives"></a>
- `readonly derivatives?: ReadonlyMap<string, NestedArray>` — Explicit pre-computed derivatives for 'symbolic' tensor-symbols under a pderiv, keyed `${symbolName}/${coordLabel}` (Task 10).
<a id="member-coords"></a>
- `readonly coords?: ReadonlyMap<string, number>` — Coordinate values for partial-derivative evaluation (Task 10).
<a id="member-metricderivatives"></a>
- `readonly metricDerivatives?: ReadonlyMap<string, NestedArray>` — v0.4.0: for metric-tensor nodes with derivativeStrategy='supplied' under a christoffel/covariant-derivative lowering. Keyed `${metricName}/${coordLabel}` (e.g., 'g/μ'). Each value is the full metric Jacobian slice — shape [N,N] for the partial derivative of an N×N metric w.r.t. one coordinate.

## See Also

[`GridField`](GridField.md) · [`NestedArray`](NestedArray.md) · [`bianchiResidual`](bianchiResidual.md) · [`checkKillingEquation`](checkKillingEquation.md) · [`ChristoffelAccess`](ChristoffelAccess.md) · [`ChristoffelAtFn`](ChristoffelAtFn.md)

## Reference

- [Public API index](../../../API.md)
- [numerical category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/numerical/types.ts#L34`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/numerical/types.ts#L34)

<!-- END GENERATED -->
