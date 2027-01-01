[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / Observable

# Observable

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/composition/compose-symbolic.ts:38`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/compose-symbolic.ts#L38)

**Usage**

```ts
interface Observable
```

A composed quantity carrying its SYMBOLIC form and an executable evaluator — the shared return contract Part-IX §4 said was missing.

## Import

```ts
import type { Observable } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface Observable
```

## Public Members

<a id="member-name"></a>
- `readonly name: string` — Target quantity name (from `second.target`).
<a id="member-symbol"></a>
- `readonly symbol: string` — Display symbol.
<a id="member-dim"></a>
- `readonly dim: Dimension` — Dimensionally-validated SI dimension.
<a id="member-expr"></a>
- `readonly expr: ExprNode` — The composed (substituted) AST.
<a id="member-leaves"></a>
- `readonly leaves: readonly string[]` — Free leaf symbols = the required inputs (constants/literals excluded).
<a id="member-evaluate"></a>
- `evaluate(values: Readonly<Record<string, number>>): number` — Numerically evaluate the composed form. STRICT input (Eve EVE-1): every `leaves` key must be supplied and no extra key is accepted. PURE symbolic value — NOT domain-checked (unlike `composeEdges`, which throws `DomainViolationError`); use `composeEdges` for domain-checked values.

## See Also

[`composeSymbolic`](composeSymbolic.md) · [`ComposeSymbolicOptions`](ComposeSymbolicOptions.md) · [`SymbolicCompositionError`](SymbolicCompositionError.md) · [`adjudicationFor`](adjudicationFor.md) · [`ADJUDICATIONS`](ADJUDICATIONS.md) · [`AliasDisposition`](AliasDisposition.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/compose-symbolic.ts#L38`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/compose-symbolic.ts#L38)

<!-- END GENERATED -->
