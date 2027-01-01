[Universal Physics Tensor Reference](../../index.md) / [bridges](index.md) / requestCallerTableConfrontation

# requestCallerTableConfrontation

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/bridges/caller-table.ts:107`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/bridges/caller-table.ts#L107)

**Usage**

```ts
requestCallerTableConfrontation(request?)
```

Confront a caller-supplied table. Otherwise refuse. The refusal does not read or write the catalog. Several rows collapse to the row with the largest absolute residual in units of its uncertainty.

## Import

```ts
import { requestCallerTableConfrontation } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
function requestCallerTableConfrontation(request?: CallerTableRequest): CallerTableResult
```

## See Also

[`CallerTableHit`](CallerTableHit.md) · [`CallerTableRefusal`](CallerTableRefusal.md) · [`CallerTableRequest`](CallerTableRequest.md) · [`CallerTableResult`](CallerTableResult.md) · [`MeasuredCouplingRow`](MeasuredCouplingRow.md) · [`RunningProcedure`](RunningProcedure.md)

## Reference

- [Public API index](../../../API.md)
- [bridges category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/bridges/caller-table.ts#L107`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/bridges/caller-table.ts#L107)

<!-- END GENERATED -->
