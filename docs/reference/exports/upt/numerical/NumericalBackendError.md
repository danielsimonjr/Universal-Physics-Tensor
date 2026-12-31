[Universal Physics Tensor Reference](../../index.md) / [numerical](index.md) / NumericalBackendError

# NumericalBackendError

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** class · **Entry:** `.` · **Source:** [`src/numerical/errors.ts:14`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/numerical/errors.ts#L14)

**Usage**

```ts
new NumericalBackendError(message, options)
```

Error type thrown by the numerical-contraction backend. Subclass of `UPTError` so consumers can discriminate UPT-source errors with `instanceof`.

## Import

```ts
import { NumericalBackendError } from 'universal-physics-tensor';
```

## TypeScript Signatures

```ts
class NumericalBackendError
new NumericalBackendError(message: string, options?: { readonly cause?: unknown; }): NumericalBackendError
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

[`EngineCapabilityError`](EngineCapabilityError.md) · [`bianchiResidual`](bianchiResidual.md) · [`checkKillingEquation`](checkKillingEquation.md) · [`ChristoffelAccess`](ChristoffelAccess.md) · [`ChristoffelAtFn`](ChristoffelAtFn.md) · [`computeKretschmann`](computeKretschmann.md)

## Reference

- [Public API index](../../../API.md)
- [numerical category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/numerical/errors.ts#L14`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/numerical/errors.ts#L14)

<!-- END GENERATED -->
