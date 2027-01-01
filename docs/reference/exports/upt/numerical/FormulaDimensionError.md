[Universal Physics Tensor Reference](../../index.md) / [numerical](index.md) / FormulaDimensionError

# FormulaDimensionError

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** class · **Entry:** `.` · **Source:** [`src/numerical/formula-dimension.ts:28`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/numerical/formula-dimension.ts#L28)

**Usage**

```ts
new FormulaDimensionError(message)
```

A formula cannot be dimensionally analyzed (undeclared symbol, variable exponent, transcendental of a dimensional argument, unsupported node).

## Import

```ts
import { FormulaDimensionError } from 'universal-physics-tensor';
```

## TypeScript Signatures

```ts
class FormulaDimensionError
new FormulaDimensionError(message: string): FormulaDimensionError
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

[`ParsedPhysics`](ParsedPhysics.md) · [`bianchiResidual`](bianchiResidual.md) · [`checkKillingEquation`](checkKillingEquation.md) · [`ChristoffelAccess`](ChristoffelAccess.md) · [`ChristoffelAtFn`](ChristoffelAtFn.md) · [`computeKretschmann`](computeKretschmann.md)

## Reference

- [Public API index](../../../API.md)
- [numerical category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/numerical/formula-dimension.ts#L28`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/numerical/formula-dimension.ts#L28)

<!-- END GENERATED -->
