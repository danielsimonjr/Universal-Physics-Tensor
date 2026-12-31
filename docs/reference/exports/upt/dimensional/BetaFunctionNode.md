[Universal Physics Tensor Reference](../../index.md) / [dimensional](index.md) / BetaFunctionNode

# BetaFunctionNode

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/dimensional/rg-flow.ts:144`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/dimensional/rg-flow.ts#L144)

**Usage**

```ts
interface BetaFunctionNode
```

AST node for a single β-function in a multi-coupling RG flow.

## Import

```ts
import type { BetaFunctionNode } from 'universal-physics-tensor';
```

## Details

- Fields:   - `couplings` — the full coupling vector `(g_1, g_2, …)`; this is     the flow direction. Every coupling must appear here, even those     that do not enter the polynomialExpansion of this specific     β-function (so that the cross-coupling dependency structure is     captured at the type level).   - `target` — the coupling whose β-function this node represents.     MUST be one of `couplings` (by name).   - `polynomialExpansion` — the explicit β(couplings) expression as     a standard `ExprNode`. Must reduce to `DIMENSIONLESS` via the     existing `validate()`.   - `fixedPoint` — optional UV / IR fixed-point pin, one numeric     value per coupling in the same order as `couplings`. When     present, `fixedPoint.length === couplings.length` is enforced.
- The polynomial form follows Reuter 1998 + the Niedermaier-Reuter 2006 review: each β_n is a polynomial in the dimensionless couplings, truncated at some power dictated by the chosen truncation scheme (e.g. canonical Einstein-Hilbert truncation for gravity).

## TypeScript Signatures

```ts
interface BetaFunctionNode
```

## Public Members

<a id="member-kind"></a>
- `readonly kind: "beta-function"` — *Unverified: no doc comment*
<a id="member-couplings"></a>
- `readonly couplings: readonly RGCouplingNode[]` — *Unverified: no doc comment*
<a id="member-target"></a>
- `readonly target: RGCouplingNode` — *Unverified: no doc comment*
<a id="member-polynomialexpansion"></a>
- `readonly polynomialExpansion: ExprNode` — *Unverified: no doc comment*
<a id="member-fixedpoint"></a>
- `readonly fixedPoint?: readonly number[]` — *Unverified: no doc comment*

## See Also

[`BetaFunctionValidationResult`](BetaFunctionValidationResult.md) · [`rgCoupling`](rgCoupling.md) · [`RGCouplingNode`](RGCouplingNode.md) · [`validateBetaFunction`](validateBetaFunction.md) · [`validateRGCoupling`](validateRGCoupling.md)

## Reference

- [Public API index](../../../API.md)
- [dimensional category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/dimensional/rg-flow.ts#L144`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/dimensional/rg-flow.ts#L144)

<!-- END GENERATED -->
