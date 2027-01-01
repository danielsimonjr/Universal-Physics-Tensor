[Universal Physics Tensor Reference](../../index.md) / [dimensional](index.md) / TimeSymmetryPredicateNode

# TimeSymmetryPredicateNode

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/dimensional/gauge-field.ts:122`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/gauge-field.ts#L122)

**Usage**

```ts
interface TimeSymmetryPredicateNode
```

AST predicate node for the Wheeler-Feynman time-symmetry condition.

## Import

```ts
import type { TimeSymmetryPredicateNode } from 'universal-physics-tensor';
```

## Details

- Asserts that the dimensionless time-symmetry residual
- |A_ret − A_adv| / |A_ret + A_adv| ≤ ε
- is bounded by `epsilon`. Under the absorber boundary condition (Wheeler & Feynman 1945), this residual is identically 0 on physical states. A non-zero `epsilon` documents the allowable deviation (e.g., a Cramer 1986 experimental bound of 10⁻²).
- This is a PREDICATE node (like `EinsteinFieldEquationNode`) — not a value-producing expression. Numerical evaluation of the residual for specific field amplitudes is out of scope; the catalog relation be-50 that consumes this node has no numerical evaluator.

### TypeScript signatures

```ts
interface TimeSymmetryPredicateNode
```

## Public Members

<a id="member-kind"></a>
- `readonly kind: "time-symmetry-predicate"` — Discriminator: `'time-symmetry-predicate'`.
<a id="member-retarded"></a>
- `readonly retarded: GaugeFieldNode` — The retarded gauge potential A_μ^ret. Must have `arrowOfTime: 'retarded'`.
<a id="member-advanced"></a>
- `readonly advanced: GaugeFieldNode` — The advanced gauge potential A_μ^adv. Must have `arrowOfTime: 'advanced'`.
<a id="member-epsilon"></a>
- `readonly epsilon: number` — Bound on the time-symmetry residual: |A_ret − A_adv| / |A_ret + A_adv| ≤ epsilon. Must be strictly positive and finite. Set to a small value (e.g., 1e-3) to encode an experimental bound, or to `Number.EPSILON` to assert near-exact absorber-theory symmetry.

## See Also

[`ArrowOfTime`](ArrowOfTime.md) · [`GaugeFieldNode`](GaugeFieldNode.md) · [`TimeSymmetryPredicateValidationResult`](TimeSymmetryPredicateValidationResult.md) · [`validateGaugeField`](validateGaugeField.md) · [`validateTimeSymmetryPredicate`](validateTimeSymmetryPredicate.md)

## Reference

- [Public API index](../../../API.md)
- [dimensional category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/dimensional/gauge-field.ts#L122`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/gauge-field.ts#L122)

<!-- END GENERATED -->
