[Universal Physics Tensor Reference](../../index.md) / [core](index.md) / RegimeProvenance

# RegimeProvenance

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/core/regime-registry.ts:33`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/core/regime-registry.ts#L33)

**Usage**

```ts
interface RegimeProvenance
```

Provenance for a registered regime. Tracks WHO registered the regime (the catalog source or downstream package name) and WHEN. Per P5 Decision #4.

## Import

```ts
import type { RegimeProvenance } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface RegimeProvenance
```

## Public Members

<a id="member-registeredby"></a>
- `readonly registeredBy: string` — The package or module that registered this regime.
<a id="member-registeredat"></a>
- `readonly registeredAt: string` — ISO-8601 timestamp string. Filled in by `defineRegime`.
<a id="member-citation"></a>
- `readonly citation?: string` — Optional citation (URL, DOI, or free-text).

## See Also

[`attachRegimesToCell`](attachRegimesToCell.md) · [`AxisConvenience`](AxisConvenience.md) · [`defineDimension`](defineDimension.md) · [`defineForce`](defineForce.md) · [`defineInformation`](defineInformation.md) · [`defineRegime`](defineRegime.md)

## Reference

- [Public API index](../../../API.md)
- [core category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/core/regime-registry.ts#L33`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/core/regime-registry.ts#L33)

<!-- END GENERATED -->
