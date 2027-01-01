[Universal Physics Tensor Reference](../../index.md) / [dimensional](index.md) / KleinGordonEquationNode

# KleinGordonEquationNode

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/dimensional/klein-gordon-equation.ts:84`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/dimensional/klein-gordon-equation.ts#L84)

**Usage**

```ts
interface KleinGordonEquationNode
```

AST node for `(□ + m²) φ = J`.

## Import

```ts
import type { KleinGordonEquationNode } from 'universal-physics-tensor';
```

## Details

- Fields:   - `field`       — φ (ScalarFieldNode). The free field whose                     dynamics this equation pins.   - `mass`        — m² (scalar with dim [L^-2]). Required.   - `source`      — J (ScalarFieldNode | null). Null for the                     homogeneous Klein-Gordon (free-field) form.   - `coupling`    — tag 'klein-gordon' (no inline numeric).
- Per-component dim of every term: `[field.dim · L^-2]` (the wave operator + mass term + source all share this composite dimension).

## TypeScript Signatures

```ts
interface KleinGordonEquationNode
```

## Public Members

<a id="member-kind"></a>
- `readonly kind: "klein-gordon-equation"` — *Unverified: no doc comment*
<a id="member-field"></a>
- `readonly field: ScalarFieldNode` — *Unverified: no doc comment*
<a id="member-mass"></a>
- `readonly mass: ScalarFieldNode` — *Unverified: no doc comment*
<a id="member-source"></a>
- `readonly source: ScalarFieldNode` — *Unverified: no doc comment*
<a id="member-coupling"></a>
- `readonly coupling: "klein-gordon"` — *Unverified: no doc comment*

## See Also

[`KleinGordonEquationValidationResult`](KleinGordonEquationValidationResult.md) · [`ScalarFieldNode`](ScalarFieldNode.md) · [`validateKleinGordonEquation`](validateKleinGordonEquation.md) · [`ACCELERATION`](ACCELERATION.md) · [`ACTION`](ACTION.md) · [`add`](add.md)

## Reference

- [Public API index](../../../API.md)
- [dimensional category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/dimensional/klein-gordon-equation.ts#L84`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/dimensional/klein-gordon-equation.ts#L84)

<!-- END GENERATED -->
