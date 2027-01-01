[Universal Physics Tensor Reference](../../index.md) / [dimensional](index.md) / validateBetaFunction

# validateBetaFunction

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/dimensional/rg-flow.ts:189`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/dimensional/rg-flow.ts#L189)

**Usage**

```ts
validateBetaFunction(node)
```

Validate a `BetaFunctionNode`.

## Import

```ts
import { validateBetaFunction } from 'universal-physics-tensor';
```

## Details

- Predicates:
- 1. **Coupling list non-empty**: `couplings.length >= 1`. A flow      with no couplings has no β-function to define.   2. **Every coupling is well-formed**: each entry passes      `validateRGCoupling`. Names must be unique.   3. **Target ∈ couplings**: `target.name` appears in      `couplings.map(c => c.name)`. Throws an Error scoped      `'BetaFunctionNode: target …'` on miss.   4. **Polynomial dimensionless**: `validate(polynomialExpansion)`      succeeds and yields `DIMENSIONLESS`. Anything else throws with      `'dimension'` in the message.   5. **Fixed-point length match** (if `fixedPoint` is set):      `fixedPoint.length === couplings.length`. Each value must be      finite. Throws scoped `'BetaFunctionNode: fixedPoint …'` on      mismatch.

## TypeScript Signatures

```ts
function validateBetaFunction(node: BetaFunctionNode): BetaFunctionValidationResult
```

## See Also

[`BetaFunctionNode`](BetaFunctionNode.md) · [`BetaFunctionValidationResult`](BetaFunctionValidationResult.md) · [`rgCoupling`](rgCoupling.md) · [`RGCouplingNode`](RGCouplingNode.md) · [`validateRGCoupling`](validateRGCoupling.md)

## Reference

- [Public API index](../../../API.md)
- [dimensional category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/dimensional/rg-flow.ts#L189`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/dimensional/rg-flow.ts#L189)

<!-- END GENERATED -->
