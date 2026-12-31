[Universal Physics Tensor Reference](../../index.md) / [core](index.md) / FluxViolationError

# FluxViolationError

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** class · **Entry:** `.` · **Source:** [`src/core/flux-rules.ts:73`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/core/flux-rules.ts#L73)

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

## TypeScript Signatures

```ts
class FluxViolationError
new FluxViolationError(ruleName: FluxRuleKind, cellId: string, message: string): FluxViolationError
```

## Public Members

<a id="member-rulename"></a>
- `readonly ruleName: FluxRuleKind` — *Unverified: no doc comment*
<a id="member-cellid"></a>
- `readonly cellId: string` — *Unverified: no doc comment*
<a id="member-name"></a>
- `name: string` — *Unverified: no doc comment*
<a id="member-message"></a>
- `message: string` — *Unverified: no doc comment*
<a id="member-stack"></a>
- `stack?: string` — *Unverified: no doc comment*
<a id="member-cause"></a>
- `cause?: unknown` — *Unverified: no doc comment*

## See Also

[`FluxDiagnostic`](FluxDiagnostic.md) · [`FluxReport`](FluxReport.md) · [`FluxRuleKind`](FluxRuleKind.md) · [`ALPHA`](ALPHA.md) · [`attachRegimesToCell`](attachRegimesToCell.md) · [`Axes`](Axes.md)

## Reference

- [Public API index](../../../API.md)
- [core category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/core/flux-rules.ts#L73`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/core/flux-rules.ts#L73)

<!-- END GENERATED -->
