[Universal Physics Tensor Reference](../../index.md) / [core](index.md) / FluxViolationError

# FluxViolationError

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** class · **Entry:** `.` · **Source:** [`src/core/flux-rules.ts:73`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/core/flux-rules.ts#L73)

**Usage**

```ts
new FluxViolationError(ruleName, cellId, message)
```

Thrown when `UniversalTensor.addCell` rejects a cell before modifying storage. Coordinate checks reject a bridge with identical endpoints, a law with empty `scales × forces` or an emergence with fewer than two indices.

## Import

```ts
import { FluxViolationError } from 'universal-physics-tensor';
```

## Details

- The causality rule rejects bridges from coarser to finer scales unless the reviewed `causalityWhitelist` permits the direction (2026-06-11 decision).

### TypeScript signatures

```ts
class FluxViolationError
new FluxViolationError(ruleName: FluxRuleKind, cellId: string, message: string): FluxViolationError
```

## Public Members

<a id="member-rulename"></a>
- `readonly ruleName: FluxRuleKind` — *Unverified: no doc comment*
<a id="member-cellid"></a>
- `readonly cellId: string` — *Unverified: no doc comment*

## See Also

[`FluxDiagnostic`](FluxDiagnostic.md) · [`FluxReport`](FluxReport.md) · [`ALPHA`](ALPHA.md) · [`attachRegimesToCell`](attachRegimesToCell.md) · [`Axes`](Axes.md) · [`AxesRegistry`](AxesRegistry.md)

## Reference

- [Public API index](../../../API.md)
- [core category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/core/flux-rules.ts#L73`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/core/flux-rules.ts#L73)

<!-- END GENERATED -->
