[Universal Physics Tensor Reference](../../index.md) / [core](index.md) / FluxReport

# FluxReport

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/core/flux-rules.ts:56`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/core/flux-rules.ts#L56)

**Usage**

```ts
interface FluxReport
```

Aggregated report returned by `runRules()` / consumer-facing `fluxDiagnostics()`. Per-tier counts are pre-computed for cheap consumer-side branching.

## Import

```ts
import type { FluxReport } from 'universal-physics-tensor';
```

## TypeScript Signatures

```ts
interface FluxReport
```

## Public Members

<a id="member-diagnostics"></a>
- `readonly diagnostics: readonly FluxDiagnostic[]` — *Unverified: no doc comment*
<a id="member-errorcount"></a>
- `readonly errorCount: number` — *Unverified: no doc comment*
<a id="member-warningcount"></a>
- `readonly warningCount: number` — *Unverified: no doc comment*
<a id="member-infocount"></a>
- `readonly infoCount: number` — *Unverified: no doc comment*

## See Also

[`FluxDiagnostic`](FluxDiagnostic.md) · [`FluxRuleKind`](FluxRuleKind.md) · [`FluxViolationError`](FluxViolationError.md) · [`ALPHA`](ALPHA.md) · [`attachRegimesToCell`](attachRegimesToCell.md) · [`Axes`](Axes.md)

## Reference

- [Public API index](../../../API.md)
- [core category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/core/flux-rules.ts#L56`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/core/flux-rules.ts#L56)

<!-- END GENERATED -->
