[Universal Physics Tensor Reference](../../index.md) / [relations](index.md) / FormalFidelity

# FormalFidelity

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** type · **Entry:** `./atlas` · **Source:** [`src/relations/types.ts:91`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/relations/types.ts#L91)

**Usage**

```ts
type FormalFidelity
```

How a formal reference's statement was checked against the physics it claims to state (Phase 4 design note §3).

## Import

```ts
import type { FormalFidelity } from 'universal-physics-tensor/atlas';
```

## Details

- `'two-formalizers'` — two people formalized it independently and agreed.
- `'back-translation'` — a reviewer who had not seen the source translated the formal statement back to prose and it matched.
- `'sanity-lemmas'` — the statement was instantiated on known cases in `tests/atlas/formal-sanity.test.ts`. A PhysJS reference carries it only when its key is in `PHYSJS_SANITY_LEMMA_KEYS` and its manifest row is also reviewed (below).
- `'reviewed-manifest'` — the manifest row (key, theorem, kind, covers line, proof status, axioms, nested statements) was read against the bridge it keys and pinned by its hash in `src/atlas/physjs-reviewed.ts`; `physjsFormalRef` recomputes the hash and emits this value only on a match. The statement was not instantiated on a known case.
- `'unreviewed'` — recorded, not checked. **Earns no tag, by construction.** A PhysJS key whose row is not in the reviewed table, or that is ahead of the catalog, derives this value.
- No value here is hand-set on a record: `physjsFormalRef` derives it.

### TypeScript signatures

```ts
type FormalFidelity =
  | 'two-formalizers'
  | 'back-translation'
  | 'sanity-lemmas'
  | 'reviewed-manifest'
  | 'unreviewed';
```

## See Also

[`FormalRef`](FormalRef.md) · [`FormalRefKind`](FormalRefKind.md) · [`composeRelation`](composeRelation.md) · [`COMPOSITION_TABLE`](COMPOSITION_TABLE.md) · [`NO_COMPOSITE_CLAIM`](NO_COMPOSITE_CLAIM.md) · [`regimeHolds`](regimeHolds.md)

## Reference

- [Public API index](../../../API.md)
- [relations category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/relations/types.ts#L91`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/relations/types.ts#L91)

<!-- END GENERATED -->
