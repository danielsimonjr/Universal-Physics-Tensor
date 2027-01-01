[Universal Physics Tensor Reference](../../index.md) / [dimensional](index.md) / validateRGCoupling

# validateRGCoupling

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/dimensional/rg-flow.ts:99`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/dimensional/rg-flow.ts#L99)

**Usage**

```ts
validateRGCoupling(node)
```

Validate an `RGCouplingNode`.

## Import

```ts
import { validateRGCoupling } from 'universal-physics-tensor';
```

## Details

- Predicates:   1. `name` is a non-empty string (dimension validators reject empty      labels because they make error messages unintelligible).   2. `dim` is `DIMENSIONLESS` (RG-discipline invariant; physical      dimension is absorbed into the running scale `k`).
- Throws an `Error` with `"name"` / `"dimension"` in the message on failure.

## TypeScript Signatures

```ts
function validateRGCoupling(node: RGCouplingNode): void
```

## See Also

[`BetaFunctionNode`](BetaFunctionNode.md) · [`BetaFunctionValidationResult`](BetaFunctionValidationResult.md) · [`rgCoupling`](rgCoupling.md) · [`RGCouplingNode`](RGCouplingNode.md) · [`validateBetaFunction`](validateBetaFunction.md)

## Reference

- [Public API index](../../../API.md)
- [dimensional category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/dimensional/rg-flow.ts#L99`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/dimensional/rg-flow.ts#L99)

<!-- END GENERATED -->
