[Universal Physics Tensor Reference](../../index.md) / [core](index.md) / lookupRegime

# lookupRegime

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/core/regime-registry.ts:175`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/core/regime-registry.ts#L175)

**Usage**

```ts
lookupRegime(axis, tag)
```

Look up a registered regime by `(axis, tag)`. Returns `undefined` if not registered.

## Import

```ts
import { lookupRegime } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
function lookupRegime(axis: AxisName, tag: string): RegimeValueBase | undefined
```

## See Also

[`attachRegimesToCell`](attachRegimesToCell.md) · [`AxisConvenience`](AxisConvenience.md) · [`defineDimension`](defineDimension.md) · [`defineForce`](defineForce.md) · [`defineInformation`](defineInformation.md) · [`defineRegime`](defineRegime.md)

## Reference

- [Public API index](../../../API.md)
- [core category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/core/regime-registry.ts#L175`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/core/regime-registry.ts#L175)

<!-- END GENERATED -->
