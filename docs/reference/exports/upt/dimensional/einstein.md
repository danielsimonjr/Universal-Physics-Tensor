[Universal Physics Tensor Reference](../../index.md) / [dimensional](index.md) / einstein

# einstein

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/dimensional/curvature.ts:312`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/dimensional/curvature.ts#L312)

**Usage**

```ts
einstein(R, g, gInverse)
```

Build the Einstein tensor G_μν = R_μν − ½ R g_μν as a composite ExprNode.

## Import

```ts
import { einstein } from 'universal-physics-tensor';
```

## Details

- **Convention.** The Einstein tensor adds the scalar-trace subtraction term `½ R g_μν` to Ricci — it does NOT introduce a new contraction convention. The inner Ricci `R_μν` inherits Carroll Eq. 3.91 from `ricci(R)` (contraction on `lowerIndices[1]`, the middle/μ slot in R^ρ_σμν; see RicciTensorNode JSDoc for the index-map diagram). The scalar trace is `R = g^μν R_μν`. The result `G_μν` shares free indices {μ_out, ν_out} with `ricci(R)`.
- **Algebra (sanity check).**   - de Sitter (n=4): `R_μν = Λ g_μν`, `R = 4Λ` ⇒     `G_μν = Λ g_μν − ½·4Λ·g_μν = −Λ g_μν`. Vacuum Einstein equation     `G_μν + Λ g_μν = 0` holds.   - Schwarzschild (vacuum): `R_μν ≡ 0`, `R = 0` ⇒ `G_μν ≡ 0`.   - Trace identity (any metric, n=4): `g^μν G_μν = R − ½·R·4 = −R`.
- **AST shape.** Single `einstein-tensor` node wrapping `R`, `gLower`, `gInverse`. Validator and numerical lowering each have a dedicated arm; no AST rewrite into `ricci(R) − ½ R g_μν` happens (the subtraction term would require tensor-valued scalar multiplication). For the equation with a stress-energy source use `EinsteinFieldEquationNode` and `evaluateEinsteinEquationResidual`.

## TypeScript Signatures

```ts
function einstein(R: RiemannTensorNode, g: MetricTensorNode, gInverse: MetricTensorNode): ExprNode
```

## See Also

[`ricci`](ricci.md) · [`ACCELERATION`](ACCELERATION.md) · [`ACTION`](ACTION.md) · [`add`](add.md) · [`AffineTemperature`](AffineTemperature.md) · [`AmbiguousUnitError`](AmbiguousUnitError.md)

## Reference

- [Public API index](../../../API.md)
- [dimensional category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/dimensional/curvature.ts#L312`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/dimensional/curvature.ts#L312)

<!-- END GENERATED -->
