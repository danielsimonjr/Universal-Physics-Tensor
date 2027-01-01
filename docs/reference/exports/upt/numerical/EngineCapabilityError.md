[Universal Physics Tensor Reference](../../index.md) / [numerical](index.md) / EngineCapabilityError

# EngineCapabilityError

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** class · **Entry:** `.` · **Source:** [`src/numerical/errors.ts:27`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/numerical/errors.ts#L27)

**Usage**

```ts
new EngineCapabilityError(engineName, missingMethod, options)
```

Thrown when a TensorEngine method required for an operation is not implemented by the active engine. Call `hasAutogradSupport(engine)` before invoking AD methods to avoid this error.

## Import

```ts
import { EngineCapabilityError } from 'universal-physics-tensor';
```

## TypeScript Signatures

```ts
class EngineCapabilityError
new EngineCapabilityError(engineName: string, missingMethod: string, options?: { readonly cause?: unknown; }): EngineCapabilityError
```

## Public Members

<a id="member-enginename"></a>
- `readonly engineName: string` — *Unverified: no doc comment*
<a id="member-missingmethod"></a>
- `readonly missingMethod: string` — *Unverified: no doc comment*
<a id="member-name"></a>
- `name: string` — *Unverified: no doc comment*
<a id="member-message"></a>
- `message: string` — *Unverified: no doc comment*
<a id="member-stack"></a>
- `stack?: string` — *Unverified: no doc comment*
<a id="member-cause"></a>
- `cause?: unknown` — *Unverified: no doc comment*

## See Also

[`NumericalBackendError`](NumericalBackendError.md) · [`bianchiResidual`](bianchiResidual.md) · [`checkKillingEquation`](checkKillingEquation.md) · [`ChristoffelAccess`](ChristoffelAccess.md) · [`ChristoffelAtFn`](ChristoffelAtFn.md) · [`computeKretschmann`](computeKretschmann.md)

## Reference

- [Public API index](../../../API.md)
- [numerical category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/numerical/errors.ts#L27`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/numerical/errors.ts#L27)

<!-- END GENERATED -->
