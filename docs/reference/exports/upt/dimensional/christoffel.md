[Universal Physics Tensor Reference](../../index.md) / [dimensional](index.md) / christoffel

# christoffel

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/dimensional/connection.ts:41`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/connection.ts#L41)

**Usage**

```ts
christoffel(gLower, gInverse, upper, lowerA, lowerB, xCoord)
```

Christoffel symbol Γ^λ_μν = (1/2) g^λρ (∂_μ g_ρν + ∂_ν g_ρμ − ∂_ρ g_μν).

## Import

```ts
import { christoffel } from 'universal-physics-tensor';
```

## Details

- Builds a composite expression using binary subtraction at the outer level (∂_μ g_ρν + ∂_ν g_ρμ) − ∂_ρ g_μν.
- The fresh dummy label ρ is generated via the deterministic freshLabel scheme (Part-VIII §VIII.5 TENSOR-RULE raise-lower-fresh-label-deterministic): tries 'ρ' first; falls back to 'ρ_1', 'ρ_2', … until non-colliding.
- Per v0.4.0-Design.md §5; Levi-Civita connection only.
- **Param:** gLower Covariant metric g_ab (both indices lower).
- **Param:** gInverse Contravariant inverse metric g^ab (both indices upper).
- **Param:** upper Free upper index label λ.
- **Param:** lowerA First free lower index label μ.
- **Param:** lowerB Second free lower index label ν.
- **Param:** xCoord Coordinate tensor x^α — used as the wrt argument for pderiv.

### TypeScript signatures

```ts
function christoffel(gLower: MetricTensorNode, gInverse: MetricTensorNode, upper: string, lowerA: string, lowerB: string, xCoord: TensorSymbolNode): ExprNode
```

## See Also

[`ACCELERATION`](ACCELERATION.md) · [`ACTION`](ACTION.md) · [`add`](add.md) · [`AffineTemperature`](AffineTemperature.md) · [`AmbiguousUnitError`](AmbiguousUnitError.md) · [`AREA`](AREA.md)

## Reference

- [Public API index](../../../API.md)
- [dimensional category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/dimensional/connection.ts#L41`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/connection.ts#L41)

<!-- END GENERATED -->
