[Universal Physics Tensor Reference](../../index.md) / [atlas](index.md) / ATLAS_RECORD_SCHEMA_VERSION

# ATLAS_RECORD_SCHEMA_VERSION

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** const · **Entry:** `./atlas` · **Source:** [`src/atlas/serialize.ts:52`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/atlas/serialize.ts#L52)

**Usage**

```ts
ATLAS_RECORD_SCHEMA_VERSION
```

Record major version of a family record: the `schemaVersion` field of the family files (`oscillators.json`, `diffusion.json`, `waves.json`) and of each `families[]` entry of `atlas.json`, which the package ships under `data/atlas/`. A reader compares that field against this value. The top-level `schemaVersion` of `atlas.json` and the `schemaVersion` of `witness-results.json` are literals of their own modules, not this constant. `atlas.jsonld` and `qudt-resolution.json` carry no `schemaVersion`. No public function emits this value; the serializer that writes the family records is internal.

## Import

```ts
import { ATLAS_RECORD_SCHEMA_VERSION } from 'universal-physics-tensor/atlas';
```

## Details

### TypeScript signatures

```ts
const ATLAS_RECORD_SCHEMA_VERSION: "0"
```

## See Also

[`ApproximationBound`](ApproximationBound.md) · [`ATLAS_FAMILIES`](ATLAS_FAMILIES.md) · [`AtlasBridge`](AtlasBridge.md) · [`AtlasFamily`](AtlasFamily.md) · [`AtlasModel`](AtlasModel.md) · [`AtlasRejection`](AtlasRejection.md)

## Reference

- [Public API index](../../../API.md)
- [atlas category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/atlas/serialize.ts#L52`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/atlas/serialize.ts#L52)

<!-- END GENERATED -->
