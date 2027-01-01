[Universal Physics Tensor Reference](../../index.md) / [relations](index.md) / composeRelation

# composeRelation

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `./atlas` · **Source:** [`src/relations/composition-table.ts:150`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/relations/composition-table.ts#L150)

**Usage**

```ts
composeRelation(first, second)
```

The relation a chain of two bridges asserts, or `'no-composite-claim'` when the composition table makes no assertion for that pair.

## Import

```ts
import { composeRelation } from 'universal-physics-tensor/atlas';
```

## Details

### TypeScript signatures

```ts
function composeRelation(first: RelationType, second: RelationType): CompositionResult
```

## See Also

[`COMPOSITION_TABLE`](COMPOSITION_TABLE.md) · [`NO_COMPOSITE_CLAIM`](NO_COMPOSITE_CLAIM.md) · [`FormalFidelity`](FormalFidelity.md) · [`FormalRef`](FormalRef.md) · [`FormalRefKind`](FormalRefKind.md) · [`regimeHolds`](regimeHolds.md)

## Reference

- [Public API index](../../../API.md)
- [relations category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/relations/composition-table.ts#L150`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/relations/composition-table.ts#L150)

<!-- END GENERATED -->
