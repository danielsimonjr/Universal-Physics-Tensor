[Universal Physics Tensor Reference](../../index.md) / [numerical](index.md) / bianchiResidual

# bianchiResidual

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/numerical/bianchi-residual.ts:59`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/numerical/bianchi-residual.ts#L59)

**Usage**

```ts
bianchiResidual(R)
```

Build the second-Bianchi-identity residual `B_{λμνρσ}` as a composite object with both an AST representation and evaluator closures.

## Import

```ts
import { bianchiResidual } from 'universal-physics-tensor';
```

## Details

- **Return shape (deviates from `ricci()`/`einstein()`'s plain-ExprNode return):** Bianchi is a 5-index residual tensor whose primary purpose is to be EVALUATED and reduced to its max-absolute value. Callers that just want the scalar self-consistency check use `evaluateMax`; callers that want to inspect per-component residual structure use `evaluate`. The underlying `residual: ExprNode` is exposed for downstream symbolic consumers (validator, equation-homogeneity checks).
- **Convention.** Carroll Eq. 3.95 cyclic form on the first three lower indices of the all-lower Riemann:
- B_{λμνρσ} = ∇_λ R_{μνρσ} + ∇_μ R_{νλρσ} + ∇_ν R_{λμρσ} = 0
- **Implementation (Approach 1 — full ∇, not raw ∂).** Lowering computes each `∇_λ R_{μνρσ}` term with full Christoffel corrections (one per lower index of R), then sums cyclically. The lowered Riemann itself is computed by lowering the upper-ρ of R^ρ_{σμν} on the JS side after the Riemann lowering pipeline. This avoids a `lower()` AST round trip at each sample.
- **Numerical-noise discussion.** The cyclic sum involves one extra coordinate-derivative on R_{μνρσ}, which itself sits on a ∂g→Γ→∂Γ→R FD stack. Schwarzschild + de Sitter empirical residuals are reported in `tests/dimensional/bianchi-residual.test.ts`; expected per-component noise floor is ~1e-7 to 1e-8 — much looser than the Task 6 Riemann floor (~8e-10) because of the extra FD layer.

### TypeScript signatures

```ts
function bianchiResidual(R: RiemannTensorNode): { residual: ExprNode; evaluate: LazyEvaluator; evaluateMax: (engine: TensorEngine, inputs: NumericalInputs) => Promise<number>; }
```

## See Also

[`checkKillingEquation`](checkKillingEquation.md) · [`ChristoffelAccess`](ChristoffelAccess.md) · [`ChristoffelAtFn`](ChristoffelAtFn.md) · [`computeKretschmann`](computeKretschmann.md) · [`CovariantEikonalInputs`](CovariantEikonalInputs.md) · [`CovariantEikonalResult`](CovariantEikonalResult.md)

## Reference

- [Public API index](../../../API.md)
- [numerical category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/numerical/bianchi-residual.ts#L59`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/numerical/bianchi-residual.ts#L59)

<!-- END GENERATED -->
