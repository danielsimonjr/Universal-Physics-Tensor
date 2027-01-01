[Universal Physics Tensor Reference](../../index.md) / [core](index.md) / FluxDiagnostic

# FluxDiagnostic

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/core/flux-rules.ts:42`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/core/flux-rules.ts#L42)

**Usage**

```ts
interface FluxDiagnostic
```

A single rule-evaluation outcome surfaced to consumers via `fluxDiagnostics()` or `FluxViolationError`. Severity follows the info/warning/error tiering pinned in the design.

## Import

```ts
import type { FluxDiagnostic } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface FluxDiagnostic
```

## Public Members

<a id="member-severity"></a>
- `readonly severity: "error" | "info" | "warning"` — *Unverified: no doc comment*
<a id="member-rulename"></a>
- `readonly ruleName: FluxRuleKind` — *Unverified: no doc comment*
<a id="member-cellid"></a>
- `readonly cellId: string` — *Unverified: no doc comment*
<a id="member-message"></a>
- `readonly message: string` — *Unverified: no doc comment*

## See Also

[`FluxReport`](FluxReport.md) · [`FluxViolationError`](FluxViolationError.md) · [`ALPHA`](ALPHA.md) · [`attachRegimesToCell`](attachRegimesToCell.md) · [`Axes`](Axes.md) · [`AxesRegistry`](AxesRegistry.md)

## Reference

- [Public API index](../../../API.md)
- [core category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/core/flux-rules.ts#L42`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/core/flux-rules.ts#L42)

<!-- END GENERATED -->
