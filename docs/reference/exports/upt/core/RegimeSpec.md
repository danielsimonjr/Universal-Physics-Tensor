[Universal Physics Tensor Reference](../../index.md) / [core](index.md) / RegimeSpec

# RegimeSpec

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/core/regime-registry.ts:73`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/core/regime-registry.ts#L73)

**Usage**

```ts
interface RegimeSpec
```

Spec passed to `defineRegime` to register a new regime value under a given axis. The `provenance.registeredAt` field is filled by `defineRegime` (so callers don't have to thread the timestamp themselves).

## Import

```ts
import type { RegimeSpec } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface RegimeSpec<Axis extends AxisName = AxisName>
```

## Public Members

<a id="member-axis"></a>
- `readonly axis: Axis` — *Unverified: no doc comment*
<a id="member-tag"></a>
- `readonly tag: string` — *Unverified: no doc comment*
<a id="member-displayname"></a>
- `readonly displayName: string` — *Unverified: no doc comment*
<a id="member-tags"></a>
- `readonly tags?: readonly string[]` — *Unverified: no doc comment*
<a id="member-limits"></a>
- `readonly limits?: { readonly min?: number; readonly max?: number; }` — *Unverified: no doc comment*
<a id="member-provenance"></a>
- `readonly provenance: Omit<RegimeProvenance, "registeredAt"> & { readonly registeredAt?: string; }` — *Unverified: no doc comment*

## See Also

[`attachRegimesToCell`](attachRegimesToCell.md) · [`AxisConvenience`](AxisConvenience.md) · [`defineDimension`](defineDimension.md) · [`defineForce`](defineForce.md) · [`defineInformation`](defineInformation.md) · [`defineRegime`](defineRegime.md)

## Reference

- [Public API index](../../../API.md)
- [core category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/core/regime-registry.ts#L73`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/core/regime-registry.ts#L73)

<!-- END GENERATED -->
