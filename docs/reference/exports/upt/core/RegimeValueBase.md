[Universal Physics Tensor Reference](../../index.md) / [core](index.md) / RegimeValueBase

# RegimeValueBase

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/core/regime-registry.ts:53`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/core/regime-registry.ts#L53)

**Usage**

```ts
interface RegimeValueBase
```

The base shape every registered regime carries. Implementation detail: callers always interact via the per-axis convenience APIs (`defineScale`, `defineForce`, …) which narrow `axis` to a literal at the type level.

## Import

```ts
import type { RegimeValueBase } from 'universal-physics-tensor';
```

## Details

- Per P5 Decision #2 (locked field set): `axis`, `tag`, `displayName`, `tags?`, `limits?`, `provenance`.

### TypeScript signatures

```ts
interface RegimeValueBase
```

## Public Members

<a id="member-axis"></a>
- `readonly axis: AxisName` — *Unverified: no doc comment*
<a id="member-tag"></a>
- `readonly tag: string` — *Unverified: no doc comment*
<a id="member-displayname"></a>
- `readonly displayName: string` — *Unverified: no doc comment*
<a id="member-tags"></a>
- `readonly tags?: readonly string[]` — *Unverified: no doc comment*
<a id="member-limits"></a>
- `readonly limits?: { readonly min?: number; readonly max?: number; }` — *Unverified: no doc comment*
<a id="member-provenance"></a>
- `readonly provenance: RegimeProvenance` — *Unverified: no doc comment*

## See Also

[`attachRegimesToCell`](attachRegimesToCell.md) · [`AxisConvenience`](AxisConvenience.md) · [`defineDimension`](defineDimension.md) · [`defineForce`](defineForce.md) · [`defineInformation`](defineInformation.md) · [`defineRegime`](defineRegime.md)

## Reference

- [Public API index](../../../API.md)
- [core category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/core/regime-registry.ts#L53`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/core/regime-registry.ts#L53)

<!-- END GENERATED -->
