[Universal Physics Tensor Reference](../../index.md) / [canonical](index.md) / CANONICAL_TENSOR_CONFIG

# CANONICAL_TENSOR_CONFIG

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** const · **Entry:** `.` · **Source:** [`src/canonical/seed-l-layer.ts:21`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/canonical/seed-l-layer.ts#L21)

**Usage**

```ts
CANONICAL_TENSOR_CONFIG
```

A `TensorConfig` whose axes cover every regime the canonical registry uses, so `seedCanonicalLaws` never trips axis-membership validation. The scale, force and symmetry lists are the tensor's own unions (`PhysicalScale`, `Force`, `Symmetry`), written here because the canonical layer may not import the composition layer's axis registry (`layer:check`); `tests/composition/axes.test.ts` compares them to that registry so the two cannot drift apart. The information measures are the tensor's camelCase vocabulary (`InformationMeasure`).

## Import

```ts
import { CANONICAL_TENSOR_CONFIG } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
const CANONICAL_TENSOR_CONFIG: TensorConfig
```

## See Also

[`canonicalToLaw`](canonicalToLaw.md) · [`seedCanonicalLaws`](seedCanonicalLaws.md) · [`bridgesWithoutCanonicalPartner`](bridgesWithoutCanonicalPartner.md) · [`CANONICAL_BY_ID`](CANONICAL_BY_ID.md) · [`CANONICAL_EQUATIONS`](CANONICAL_EQUATIONS.md) · [`canonicalByDomain`](canonicalByDomain.md)

## Reference

- [Public API index](../../../API.md)
- [canonical category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/canonical/seed-l-layer.ts#L21`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/canonical/seed-l-layer.ts#L21)

<!-- END GENERATED -->
