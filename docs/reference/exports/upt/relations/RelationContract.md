[Universal Physics Tensor Reference](../../index.md) / [relations](index.md) / RelationContract

# RelationContract

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** type · **Entry:** `.` · **Source:** [`src/relations/types.ts:280`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/relations/types.ts#L280)

**Usage**

```ts
type RelationContract
```

The relation a record asserts, as a DISCRIMINATED UNION over `RelationType`.

## Import

```ts
import type { RelationContract } from 'universal-physics-tensor';
```

## Details

- The discriminant enforces the conditional requirements of an atlas bridge (design note §1.2).
- `approximation` REQUIRES `bound`, and `ApproximationBound` itself     mandates `horizon` + `horizonHolds`. So an approximation without a     machine horizon is a COMPILE error, not a runtime one.   - `exact-equivalence` REQUIRES `inverse`.
- The other variants require only `transformation`. Do not infer an analyticity domain, preserved quantity or ħ-order from the relation type alone (design note §2.2).

## TypeScript Signatures

```ts
type RelationContract =
  | { readonly type: 'derivation'; readonly transformation: string }
  | {
      readonly type: 'exact-equivalence';
      readonly transformation: string;
      /** REQUIRED: `'x = x0 u, t = τ/ω0'`. An equivalence without an inverse is not one. */
      readonly inverse: string;
    }
  | { readonly type: 'restriction'; readonly transformation: string }
  | {
      readonly type: 'approximation';
      readonly transformation: string;
      /** REQUIRED, and mandates its own machine horizon. */
      readonly bound: ApproximationBound;
    }
  | {
      readonly type: 'coarse-graining';
      readonly transformation: string;
      /** Optional: errors accumulate through `composeBounds` when present. */
      readonly bound?: ApproximationBound;
    }
  | { readonly type: 'analytic-continuation'; readonly transformation: string }
  | { readonly type: 'structural-analogy'; readonly transformation: string }
  | { readonly type: 'deformation-quantization'; readonly transformation: string };
```

## See Also

[`Conventions`](Conventions.md)

## Reference

- [Public API index](../../../API.md)
- [relations category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/relations/types.ts#L280`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/relations/types.ts#L280)

<!-- END GENERATED -->
