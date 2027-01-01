[Universal Physics Tensor Reference](../../index.md) / [dimensional](index.md) / validateFriedmannEquation

# validateFriedmannEquation

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/dimensional/friedmann-equation.ts:194`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/dimensional/friedmann-equation.ts#L194)

**Usage**

```ts
validateFriedmannEquation(node)
```

Validate a `friedmann-equation` node.

## Import

```ts
import { validateFriedmannEquation } from 'universal-physics-tensor';
```

## Details

- Predicates (mirroring the field-equation-helpers pattern):
- 1. **Variant discriminator** — `variant` must be one of the      known tags. Throws with `"variant"` keyword on unknown values.   2. **Classical–correction consistency** — `variant === 'classical'`      requires `correction === null`; any other variant requires      `correction !== null`. Throws with `"variant"` keyword.   3. **Free-index agreement** — trivially passes (rank-0 equation).   4. **Per-component dim equality** — `hubble.dim` must be `[T^-2]`      (H²) or `[T^-1]` (H); `density.dim` must be `[M·L^-3]`. For      `variant === 'lqc'`, `correction.dim` must be dimensionless      (the `(1 − ρ/ρ_crit)` bounce factor).   5. **Symmetry agreement** — all participants carry the trivial      `'scalar'` marker.
- Errors carry the keywords `"dimension"` / `"symmetry"` (from the field-equation-helpers) and `"variant"` (for discriminator / classical-consistency violations).

## TypeScript Signatures

```ts
function validateFriedmannEquation(node: FriedmannEquationNode): FriedmannEquationValidationResult
```

## See Also

[`FriedmannEquationNode`](FriedmannEquationNode.md) · [`FriedmannEquationValidationResult`](FriedmannEquationValidationResult.md) · [`FriedmannVariant`](FriedmannVariant.md) · [`ACCELERATION`](ACCELERATION.md) · [`ACTION`](ACTION.md) · [`add`](add.md)

## Reference

- [Public API index](../../../API.md)
- [dimensional category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/dimensional/friedmann-equation.ts#L194`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/dimensional/friedmann-equation.ts#L194)

<!-- END GENERATED -->
