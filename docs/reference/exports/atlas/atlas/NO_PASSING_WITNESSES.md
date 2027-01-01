[Universal Physics Tensor Reference](../../index.md) / [atlas](index.md) / NO_PASSING_WITNESSES

# NO_PASSING_WITNESSES

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** const · **Entry:** `./atlas` · **Source:** [`src/atlas/derive-evidence.ts:205`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/atlas/derive-evidence.ts#L205)

**Usage**

```ts
NO_PASSING_WITNESSES
```

The empty passing set, for a caller that genuinely has nothing marked passing.

## Import

```ts
import { NO_PASSING_WITNESSES } from 'universal-physics-tensor/atlas';
```

## Details

- ⚠ This is EXPORTED and must be passed EXPLICITLY. It used to be a default parameter value, and that was a defect found by post-implementation review (Eve, E1) and confirmed by execution: a record carrying three passing witnesses and a consumed convention derived `{'proposed'}` under the default — byte-identical to an empty record. A caller who simply forgot the argument got an answer indistinguishable from a real negative.
- That made a catalog-wide check VACUOUS rather than reassuring. "No row gains evidence" was the only outcome the call could produce, whatever the rows contained, so the check could not fail and proved nothing. Requiring the argument forces the caller to STATE which witnesses were verified, which is exactly the decision that must never be implicit.

### TypeScript signatures

```ts
const NO_PASSING_WITNESSES: ReadonlySet<string>
```

## See Also

[`ApproximationBound`](ApproximationBound.md) · [`ATLAS_FAMILIES`](ATLAS_FAMILIES.md) · [`ATLAS_RECORD_SCHEMA_VERSION`](ATLAS_RECORD_SCHEMA_VERSION.md) · [`AtlasBridge`](AtlasBridge.md) · [`AtlasFamily`](AtlasFamily.md) · [`AtlasModel`](AtlasModel.md)

## Reference

- [Public API index](../../../API.md)
- [atlas category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/atlas/derive-evidence.ts#L205`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/atlas/derive-evidence.ts#L205)

<!-- END GENERATED -->
