[Universal Physics Tensor Reference](../../index.md) / [dimensional](index.md) / ScalarFieldNode

# ScalarFieldNode

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/dimensional/klein-gordon-equation.ts:57`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/klein-gordon-equation.ts#L57)

**Usage**

```ts
interface ScalarFieldNode
```

Scalar field node — a typed wrapper around a rank-0 (scalar) AST value with explicit dimension + symmetry markers. Minimal so the Klein-Gordon predicate validator can check shape without recursing into the field's internal AST.

## Import

```ts
import type { ScalarFieldNode } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface ScalarFieldNode
```

## Public Members

<a id="member-kind"></a>
- `readonly kind: "scalar-field"` — Discriminator: 'scalar-field'.
<a id="member-name"></a>
- `readonly name: string` — Human-readable field name (e.g., 'phi', 'sigma').
<a id="member-dim"></a>
- `readonly dim: Dimension` — SI dimension of the scalar field value.
<a id="member-symmetry"></a>
- `readonly symmetry: "scalar"` — Symmetry tag — 'scalar' for un-indexed scalar fields.

## See Also

[`KleinGordonEquationNode`](KleinGordonEquationNode.md) · [`KleinGordonEquationValidationResult`](KleinGordonEquationValidationResult.md) · [`validateKleinGordonEquation`](validateKleinGordonEquation.md) · [`ACCELERATION`](ACCELERATION.md) · [`ACTION`](ACTION.md) · [`add`](add.md)

## Reference

- [Public API index](../../../API.md)
- [dimensional category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/dimensional/klein-gordon-equation.ts#L57`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/klein-gordon-equation.ts#L57)

<!-- END GENERATED -->
