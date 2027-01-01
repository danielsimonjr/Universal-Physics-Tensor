[Universal Physics Tensor Reference](../../index.md) / [numerical](index.md) / MetricClosure

# MetricClosure

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** type · **Entry:** `.` · **Source:** [`src/numerical/einstein-equation.ts:45`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/numerical/einstein-equation.ts#L45)

**Usage**

```ts
type MetricClosure
```

Coordinate-dependent metric closure: maps a coordinate 4-vector to a 4×4 covariant or contravariant metric matrix.

## Import

```ts
import type { MetricClosure } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
type MetricClosure = (x: ReadonlyArray<number>) => number[][];
```

## See Also

[`EinsteinEquationResidualInput`](EinsteinEquationResidualInput.md) · [`evaluateEinsteinEquationResidual`](evaluateEinsteinEquationResidual.md) · [`Vec4`](Vec4.md) · [`bianchiResidual`](bianchiResidual.md) · [`checkKillingEquation`](checkKillingEquation.md) · [`ChristoffelAccess`](ChristoffelAccess.md)

## Reference

- [Public API index](../../../API.md)
- [numerical category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/numerical/einstein-equation.ts#L45`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/numerical/einstein-equation.ts#L45)

<!-- END GENERATED -->
