[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / minConfidence

# minConfidence

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/composition/compose.ts:253`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/compose.ts#L253)

**Usage**

```ts
minConfidence(a, b)
```

Confidence demotion: the min of the two grades on the ordering established > speculative > highly-speculative.

## Import

```ts
import { minConfidence } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
function minConfidence(a: EdgeConfidence, b: EdgeConfidence): EdgeConfidence
```

## See Also

[`AliasDisposition`](AliasDisposition.md) · [`composeEdges`](composeEdges.md) · [`ComposeOptions`](ComposeOptions.md) · [`QUANTITY_IDENTIFICATIONS`](QUANTITY_IDENTIFICATIONS.md) · [`QuantityIdentification`](QuantityIdentification.md) · [`SOURCE_ALIAS_DISPOSITIONS`](SOURCE_ALIAS_DISPOSITIONS.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/compose.ts#L253`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/compose.ts#L253)

<!-- END GENERATED -->
