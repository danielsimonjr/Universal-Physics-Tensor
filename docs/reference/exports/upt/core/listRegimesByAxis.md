[Universal Physics Tensor Reference](../../index.md) / [core](index.md) / listRegimesByAxis

# listRegimesByAxis

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/core/regime-registry.ts:186`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/core/regime-registry.ts#L186)

**Usage**

```ts
listRegimesByAxis(axis)
```

Enumerate all regimes registered under a given axis. Returns a snapshot array (safe to iterate without holding a registry reference).

## Import

```ts
import { listRegimesByAxis } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
function listRegimesByAxis(axis: AxisName): ReadonlyArray<RegimeValueBase>
```

## See Also

[`attachRegimesToCell`](attachRegimesToCell.md) · [`AxisConvenience`](AxisConvenience.md) · [`defineDimension`](defineDimension.md) · [`defineForce`](defineForce.md) · [`defineInformation`](defineInformation.md) · [`defineRegime`](defineRegime.md)

## Reference

- [Public API index](../../../API.md)
- [core category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/core/regime-registry.ts#L186`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/core/regime-registry.ts#L186)

<!-- END GENERATED -->
