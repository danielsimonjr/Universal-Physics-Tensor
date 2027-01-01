[Universal Physics Tensor Reference](../../index.md) / [core](index.md) / FluxRuleKind

# FluxRuleKind

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** type · **Entry:** `.` · **Source:** [`src/core/flux-rules.ts:103`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/core/flux-rules.ts#L103)

**Usage**

```ts
type FluxRuleKind
```

Discriminated tag for the in-tree flux rules. Adding a new rule kind forces a compile-time update to every `switch` over this union via the `_exhaustive: never` discipline.

## Import

```ts
import type { FluxRuleKind } from 'universal-physics-tensor';
```

## Details

- `'dimensional-consistency'`, `'lbe-coordinate'` and `'causality'` check the catalog and cell constraints. - `'regime-consistency'` fires from `addCell`   when a cell's attached regimes contradict the cell's coordinate   axes (e.g., a `LawCell` with `scales: ['classical']` attached   to a `quantum` regime via `attachRegimesToCell`).

## TypeScript Signatures

```ts
type FluxRuleKind =
  | 'dimensional-consistency'
  | 'lbe-coordinate'
  | 'causality'
  | 'regime-consistency';
```

## See Also

[`FluxDiagnostic`](FluxDiagnostic.md) · [`FluxReport`](FluxReport.md) · [`FluxViolationError`](FluxViolationError.md) · [`ALPHA`](ALPHA.md) · [`attachRegimesToCell`](attachRegimesToCell.md) · [`Axes`](Axes.md)

## Reference

- [Public API index](../../../API.md)
- [core category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/core/flux-rules.ts#L103`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/core/flux-rules.ts#L103)

<!-- END GENERATED -->
