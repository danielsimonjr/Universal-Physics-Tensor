[Universal Physics Tensor Reference](../../index.md) / [atlas](index.md) / AtlasFamily

# AtlasFamily

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `./atlas` · **Source:** [`src/atlas/family.ts:22`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/atlas/family.ts#L22)

**Usage**

```ts
interface AtlasFamily
```

One atlas family: its models, the bridges between them, and the claimed bridges that were refuted. A rejection is evidence, not an omission, so it travels with the family rather than being dropped.

## Import

```ts
import type { AtlasFamily } from 'universal-physics-tensor/atlas';
```

## Details

### TypeScript signatures

```ts
interface AtlasFamily
```

## Public Members

<a id="member-family"></a>
- `readonly family: string` — `'oscillators'`.
<a id="member-models"></a>
- `readonly models: readonly AtlasModel[]` — *Unverified: no doc comment*
<a id="member-bridges"></a>
- `readonly bridges: readonly AtlasBridge[]` — *Unverified: no doc comment*
<a id="member-rejections"></a>
- `readonly rejections: readonly AtlasRejection[]` — *Unverified: no doc comment*

## See Also

[`ApproximationBound`](ApproximationBound.md) · [`ATLAS_FAMILIES`](ATLAS_FAMILIES.md) · [`ATLAS_RECORD_SCHEMA_VERSION`](ATLAS_RECORD_SCHEMA_VERSION.md) · [`AtlasBridge`](AtlasBridge.md) · [`AtlasModel`](AtlasModel.md) · [`AtlasRejection`](AtlasRejection.md)

## Reference

- [Public API index](../../../API.md)
- [atlas category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/atlas/family.ts#L22`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/atlas/family.ts#L22)

<!-- END GENERATED -->
