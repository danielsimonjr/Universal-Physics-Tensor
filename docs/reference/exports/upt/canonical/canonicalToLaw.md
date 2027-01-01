[Universal Physics Tensor Reference](../../index.md) / [canonical](index.md) / canonicalToLaw

# canonicalToLaw

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/canonical/seed-l-layer.ts:32`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/canonical/seed-l-layer.ts#L32)

**Usage**

```ts
canonicalToLaw(ce)
```

Map a canonical entry onto the `PhysicalLaw` shape the L-layer consumes. Canonical laws are ground truth → `confidence: 1`. Regime axes map to the law's single-valued axis arrays (empty when the regime leaves an axis open).

## Import

```ts
import { canonicalToLaw } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
function canonicalToLaw(ce: CanonicalEquation): PhysicalLaw
```

## See Also

[`CANONICAL_TENSOR_CONFIG`](CANONICAL_TENSOR_CONFIG.md) · [`seedCanonicalLaws`](seedCanonicalLaws.md) · [`bridgesWithoutCanonicalPartner`](bridgesWithoutCanonicalPartner.md) · [`CANONICAL_BY_ID`](CANONICAL_BY_ID.md) · [`CANONICAL_EQUATIONS`](CANONICAL_EQUATIONS.md) · [`canonicalByDomain`](canonicalByDomain.md)

## Reference

- [Public API index](../../../API.md)
- [canonical category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/canonical/seed-l-layer.ts#L32`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/canonical/seed-l-layer.ts#L32)

<!-- END GENERATED -->
