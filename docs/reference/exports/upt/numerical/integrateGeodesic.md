[Universal Physics Tensor Reference](../../index.md) / [numerical](index.md) / integrateGeodesic

# integrateGeodesic

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/numerical/geodesic-integrator.ts:192`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/numerical/geodesic-integrator.ts#L192)

**Usage**

```ts
integrateGeodesic(inputs)
```

Numerically integrate the geodesic equation for a timelike (or null) worldline in an arbitrary curved spacetime using a fixed-step classical fourth-order Runge-Kutta scheme.

## Import

```ts
import { integrateGeodesic } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
function integrateGeodesic(inputs: GeodesicIntegratorInputs): GeodesicIntegratorResult
```

## See Also

[`GeodesicIntegratorInputs`](GeodesicIntegratorInputs.md) · [`GeodesicIntegratorResult`](GeodesicIntegratorResult.md) · [`bianchiResidual`](bianchiResidual.md) · [`checkKillingEquation`](checkKillingEquation.md) · [`ChristoffelAccess`](ChristoffelAccess.md) · [`ChristoffelAtFn`](ChristoffelAtFn.md)

## Reference

- [Public API index](../../../API.md)
- [numerical category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/numerical/geodesic-integrator.ts#L192`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/numerical/geodesic-integrator.ts#L192)

<!-- END GENERATED -->
