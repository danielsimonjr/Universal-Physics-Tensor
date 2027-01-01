[Universal Physics Tensor Reference](../../index.md) / [bridges](index.md) / CallerTableRequest

# CallerTableRequest

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/bridges/caller-table.ts:32`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/bridges/caller-table.ts#L32)

**Usage**

```ts
interface CallerTableRequest
```

What a caller may pass. Absent fields are missing inputs, not defaults.

## Import

```ts
import type { CallerTableRequest } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface CallerTableRequest
```

## Public Members

<a id="member-table"></a>
- `readonly table?: readonly MeasuredCouplingRow[] | null` — *Unverified: no doc comment*
<a id="member-procedure"></a>
- `readonly procedure?: { readonly record?: Partial<RunningProcedureRecord> | null; readonly at?: (scale: number) => number; } | ((scale: number) => number) | null` — *Unverified: no doc comment*

## See Also

[`CallerTableHit`](CallerTableHit.md) · [`CallerTableRefusal`](CallerTableRefusal.md) · [`CallerTableResult`](CallerTableResult.md) · [`MeasuredCouplingRow`](MeasuredCouplingRow.md) · [`requestCallerTableConfrontation`](requestCallerTableConfrontation.md) · [`RunningProcedure`](RunningProcedure.md)

## Reference

- [Public API index](../../../API.md)
- [bridges category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/bridges/caller-table.ts#L32`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/bridges/caller-table.ts#L32)

<!-- END GENERATED -->
