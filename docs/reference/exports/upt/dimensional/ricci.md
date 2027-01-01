[Universal Physics Tensor Reference](../../index.md) / [dimensional](index.md) / ricci

# ricci

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/dimensional/curvature.ts:206`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/dimensional/curvature.ts#L206)

**Usage**

```ts
ricci(R)
```

Build the Ricci tensor R_μν = R^λ_{μλν} as a composite ExprNode.

## Import

```ts
import { ricci } from 'universal-physics-tensor';
```

## Details

- **Convention (Carroll Eq. 3.91).** Contract upper-ρ against the SECOND lower slot — the μ position in R^ρ_σμν, i.e., `lowerIndices[1]` in the RiemannTensorNode storage. The surviving free indices are the σ slot (`lowerIndices[0]`) → Ricci's first free output μ_out, and the ν slot (`lowerIndices[2]`) → Ricci's second free output ν_out.
- Index mapping after contraction:   - upperIndex (ρ) → contracted with lowerIndices[1] (the μ slot, λ dummy)   - lowerIndices[0] (σ) → Ricci's free output index 0 (μ_out)   - lowerIndices[2] (ν) → Ricci's free output index 1 (ν_out)   Result: R_μν with free indices {σ_label: lower, ν_label: lower}
- Index-map diagram:   R^ρ  _  σ  _  μ  _  ν       (RiemannTensorNode slots)       ↑           ↑   upper        lower[1]   <- contract these two (ρ = μ = λ)            lower[0]    lower[2]  <- become R_μν free indices
- **Why not "upper ↔ lowerIndices[0]" (the first-lower trace)?** The trace `R^λ_{λμν}` over the first pair (ρ ↔ σ) is identically zero by the first-pair antisymmetry of the (lowered) Riemann tensor — for any metric, including non-vacuum solutions like de Sitter. The constant-curvature identity `R_μν = (n-1) K g_μν` (Carroll §8.1, `R = 4Λ` in n=4) only matches the upper↔second-lower contraction. The de-Sitter Ricci-scalar test in `tests/dimensional/ricci.test.ts` is the discriminating fixture that pins this convention.
- The returned tree is a single `ricci-tensor` node wrapping the supplied Riemann. Validator and numerical lowering each have a dedicated arm — no AST rewrite into a `tensor-product`-of-Riemann happens here (the RiemannTensorNode cannot contract through a general tensor-product einsum sense; the contraction is a primitive operation walked directly).

## TypeScript Signatures

```ts
function ricci(R: RiemannTensorNode): ExprNode
```

## See Also

[`einstein`](einstein.md) · [`ACCELERATION`](ACCELERATION.md) · [`ACTION`](ACTION.md) · [`add`](add.md) · [`AffineTemperature`](AffineTemperature.md) · [`AmbiguousUnitError`](AmbiguousUnitError.md)

## Reference

- [Public API index](../../../API.md)
- [dimensional category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/dimensional/curvature.ts#L206`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/dimensional/curvature.ts#L206)

<!-- END GENERATED -->
