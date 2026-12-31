[Universal Physics Tensor Reference](../../index.md) / [numerical](index.md) / GeodesicIntegratorResult

# GeodesicIntegratorResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/numerical/geodesic-integrator.ts:86`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/numerical/geodesic-integrator.ts#L86)

**Usage**

```ts
interface GeodesicIntegratorResult
```

Result of `integrateGeodesic`.

## Import

```ts
import type { GeodesicIntegratorResult } from 'universal-physics-tensor';
```

## TypeScript Signatures

```ts
interface GeodesicIntegratorResult
```

## Public Members

<a id="member-xfinal"></a>
- `readonly xFinal: readonly [number, number, number, number]` — Final 4-position x^μ(τEnd).
<a id="member-vfinal"></a>
- `readonly vFinal: readonly [number, number, number, number]` — Final 4-velocity v^μ(τEnd).
<a id="member-trajectory"></a>
- `readonly trajectory: readonly (readonly [number, number, number, number])[]` — Sampled trajectory positions (approximately 100 evenly-spaced snapshots plus the initial point).  Useful for visualisation and diagnostics.

## See Also

[`GeodesicIntegratorInputs`](GeodesicIntegratorInputs.md) · [`integrateGeodesic`](integrateGeodesic.md) · [`bianchiResidual`](bianchiResidual.md) · [`checkKillingEquation`](checkKillingEquation.md) · [`ChristoffelAccess`](ChristoffelAccess.md) · [`ChristoffelAtFn`](ChristoffelAtFn.md)

## Reference

- [Public API index](../../../API.md)
- [numerical category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/numerical/geodesic-integrator.ts#L86`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/numerical/geodesic-integrator.ts#L86)

<!-- END GENERATED -->
