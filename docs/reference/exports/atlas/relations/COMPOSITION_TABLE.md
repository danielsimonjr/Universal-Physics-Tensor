[Universal Physics Tensor Reference](../../index.md) / [relations](index.md) / COMPOSITION_TABLE

# COMPOSITION_TABLE

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** const · **Entry:** `./atlas` · **Source:** [`src/relations/composition-table.ts:58`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/relations/composition-table.ts#L58)

**Usage**

```ts
COMPOSITION_TABLE
```

Every row of every column, written out. `Record<RelationType, …>` makes the exhaustiveness structural: a ninth `RelationType` member fails to compile here rather than silently acquiring a row of `'no-composite-claim'`.

## Import

```ts
import { COMPOSITION_TABLE } from 'universal-physics-tensor/atlas';
```

## Details

### TypeScript signatures

```ts
const COMPOSITION_TABLE: Readonly<Record<RelationType, Readonly<Record<RelationType, CompositionResult>>>>
```

## See Also

[`composeRelation`](composeRelation.md) · [`NO_COMPOSITE_CLAIM`](NO_COMPOSITE_CLAIM.md) · [`FormalFidelity`](FormalFidelity.md) · [`FormalRef`](FormalRef.md) · [`FormalRefKind`](FormalRefKind.md) · [`regimeHolds`](regimeHolds.md)

## Reference

- [Public API index](../../../API.md)
- [relations category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/relations/composition-table.ts#L58`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/relations/composition-table.ts#L58)

<!-- END GENERATED -->
