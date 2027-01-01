[Universal Physics Tensor Reference](../../index.md) / [diff](index.md) / bridgeGradientNumerical

# bridgeGradientNumerical

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/diff/bridge-gradient.ts:101`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/diff/bridge-gradient.ts#L101)

**Usage**

```ts
bridgeGradientNumerical(spec, params, opts)
```

Gradient of a bridge evaluator by **central finite differences** — the way to differentiate the catalog's plain-JS closed forms without rewriting them. Needs no engine and is synchronous.

## Import

```ts
import { bridgeGradientNumerical } from 'universal-physics-tensor';
```

## Details

- For each differentiable param with value `x` it uses the relative step `h = max(|x|, floor)·cbrt(eps)`, where `floor` is the spec's {@link BridgeDiffSpec.stepFloors} entry for that param (0 when the spec states none), and the ACTUAL representable denominator `dx = (x + h) − (x − h)` (`numerical/finite-difference`) — so the perturbation survives floating-point rounding at astrophysical scales (`M ≈ 2e30 kg`) and stays relative at atomic ones (a charge of 1.6e-19 takes a step of 1e-24, not the 6e-6 an absolute floor of 1 gave). A param at exactly 0 with no stated floor is refused with a `RangeError`: there is no scale to step by. The supplied `params` must contain every key in `spec.paramNames`; non-differentiable fields come from `spec.defaults`.

## TypeScript Signatures

```ts
function bridgeGradientNumerical<Input>(spec: BridgeDiffSpec<Input>, params: Record<string, number>, opts?: { readonly relStep?: number; }): BridgeNumericalGradientResult
```

## See Also

[`BridgeDiffSpec`](BridgeDiffSpec.md) · [`BridgeNumericalGradientResult`](BridgeNumericalGradientResult.md) · [`astDifferentiableBridgeIds`](astDifferentiableBridgeIds.md) · [`ASTGradientResult`](ASTGradientResult.md) · [`bridgeGradientAST`](bridgeGradientAST.md) · [`bridgeGradientASTById`](bridgeGradientASTById.md)

## Reference

- [Public API index](../../../API.md)
- [diff category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/diff/bridge-gradient.ts#L101`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/diff/bridge-gradient.ts#L101)

<!-- END GENERATED -->
