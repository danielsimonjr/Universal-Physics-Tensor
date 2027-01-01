[Universal Physics Tensor Reference](../../index.md) / [numerical](index.md) / NumericalBackendError

# NumericalBackendError

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** class · **Entry:** `.` · **Source:** [`src/numerical/errors.ts:14`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/numerical/errors.ts#L14)

**Usage**

```ts
new NumericalBackendError(message, options?)
```

Error type thrown by the numerical-contraction backend. Subclass of `UPTError` so consumers can discriminate UPT-source errors with `instanceof`.

## Import

```ts
import { NumericalBackendError } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
class NumericalBackendError
new NumericalBackendError(message: string, options?: { readonly cause?: unknown; }): NumericalBackendError
```

## See Also

[`EngineCapabilityError`](EngineCapabilityError.md) · [`bianchiResidual`](bianchiResidual.md) · [`checkKillingEquation`](checkKillingEquation.md) · [`ChristoffelAccess`](ChristoffelAccess.md) · [`ChristoffelAtFn`](ChristoffelAtFn.md) · [`computeKretschmann`](computeKretschmann.md)

## Reference

- [Public API index](../../../API.md)
- [numerical category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/numerical/errors.ts#L14`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/numerical/errors.ts#L14)

<!-- END GENERATED -->
