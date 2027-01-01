[Universal Physics Tensor Reference](../../index.md) / [dimensional](index.md) / FriedmannEquationNode

# FriedmannEquationNode

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/dimensional/friedmann-equation.ts:129`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/dimensional/friedmann-equation.ts#L129)

**Usage**

```ts
interface FriedmannEquationNode
```

AST node for the modified Friedmann equation

## Import

```ts
import type { FriedmannEquationNode } from 'universal-physics-tensor';
```

## Details

- H² = (8πG/3) · ρ · [variant-specific correction]
- Fields:   - `hubble`      — H or H² as a `ScalarFieldNode`. Accepted dims                     are `[T^-1]` (H) or `[T^-2]` (H²); the validator                     does NOT square the field for you, it only                     checks the stated dim is one of the two.   - `density`     — ρ as a `ScalarFieldNode`, dim `[M·L^-3]`                     (mass-density convention, aligning with BE-19's                     existing `QUANTUM_BOUNCE_RHS` encoding).   - `correction`  — the variant-specific extension. `null` IFF                     `variant === 'classical'`. For `'lqc'`, the                     correction's dim is constrained to be                     dimensionless (the `(1 − ρ/ρ_crit)` factor).                     Other non-classical variants accept any dim                     (refinement deferred to per-bridge landing).   - `variant`     — the regime discriminator. See `FriedmannVariant`.   - `coupling`    — tag `'friedmann'` representing the symbolic                     `(8πG/3)` prefactor (no inline numeric).

## TypeScript Signatures

```ts
interface FriedmannEquationNode
```

## Public Members

<a id="member-kind"></a>
- `readonly kind: "friedmann-equation"` — *Unverified: no doc comment*
<a id="member-hubble"></a>
- `readonly hubble: ScalarFieldNode` — *Unverified: no doc comment*
<a id="member-density"></a>
- `readonly density: ScalarFieldNode` — *Unverified: no doc comment*
<a id="member-correction"></a>
- `readonly correction: ScalarFieldNode` — *Unverified: no doc comment*
<a id="member-variant"></a>
- `readonly variant: FriedmannVariant` — *Unverified: no doc comment*
<a id="member-coupling"></a>
- `readonly coupling: "friedmann"` — *Unverified: no doc comment*

## See Also

[`FriedmannEquationValidationResult`](FriedmannEquationValidationResult.md) · [`FriedmannVariant`](FriedmannVariant.md) · [`validateFriedmannEquation`](validateFriedmannEquation.md) · [`ACCELERATION`](ACCELERATION.md) · [`ACTION`](ACTION.md) · [`add`](add.md)

## Reference

- [Public API index](../../../API.md)
- [dimensional category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/dimensional/friedmann-equation.ts#L129`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/dimensional/friedmann-equation.ts#L129)

<!-- END GENERATED -->
