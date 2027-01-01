[Universal Physics Tensor Reference](../../index.md) / [core](index.md) / provenanceFor

# provenanceFor

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/core/regime-registry.ts:197`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/core/regime-registry.ts#L197)

**Usage**

```ts
provenanceFor(axis, tag)
```

Get the provenance of a specific `(axis, tag)` regime. Helper for audit-tooling that needs to know who registered what.

## Import

```ts
import { provenanceFor } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
function provenanceFor(axis: AxisName, tag: string): RegimeProvenance | undefined
```

## See Also

[`attachRegimesToCell`](attachRegimesToCell.md) · [`AxisConvenience`](AxisConvenience.md) · [`defineDimension`](defineDimension.md) · [`defineForce`](defineForce.md) · [`defineInformation`](defineInformation.md) · [`defineRegime`](defineRegime.md)

## Reference

- [Public API index](../../../API.md)
- [core category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/core/regime-registry.ts#L197`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/core/regime-registry.ts#L197)

<!-- END GENERATED -->
