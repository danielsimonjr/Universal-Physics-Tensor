[Universal Physics Tensor Reference](../../index.md) / [numerical](index.md) / NonGeometrizableDimensionError

# NonGeometrizableDimensionError

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** class · **Entry:** `.` · **Source:** [`src/numerical/geometrized.ts:37`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/numerical/geometrized.ts#L37)

**Usage**

```ts
new NonGeometrizableDimensionError(message)
```

A dimension carries a non-c/G base (I/Θ/N/J ≠ 0) and cannot be geometrized by c and G alone (k_B / ε₀ extensions are out of scope for this increment).

## Import

```ts
import { NonGeometrizableDimensionError } from 'universal-physics-tensor';
```

## TypeScript Signatures

```ts
class NonGeometrizableDimensionError
new NonGeometrizableDimensionError(message: string): NonGeometrizableDimensionError
```

## Public Members

<a id="member-name"></a>
- `name: string` — *Unverified: no doc comment*
<a id="member-message"></a>
- `message: string` — *Unverified: no doc comment*
<a id="member-stack"></a>
- `stack?: string` — *Unverified: no doc comment*
<a id="member-cause"></a>
- `cause?: unknown` — *Unverified: no doc comment*

## See Also

[`fromGeometrized`](fromGeometrized.md) · [`geometrizedFactor`](geometrizedFactor.md) · [`toGeometrized`](toGeometrized.md) · [`bianchiResidual`](bianchiResidual.md) · [`checkKillingEquation`](checkKillingEquation.md) · [`ChristoffelAccess`](ChristoffelAccess.md)

## Reference

- [Public API index](../../../API.md)
- [numerical category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/numerical/geometrized.ts#L37`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/numerical/geometrized.ts#L37)

<!-- END GENERATED -->
