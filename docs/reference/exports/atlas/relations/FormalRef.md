[Universal Physics Tensor Reference](../../index.md) / [relations](index.md) / FormalRef

# FormalRef

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `./atlas` · **Source:** [`src/relations/types.ts:128`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/relations/types.ts#L128)

**Usage**

```ts
interface FormalRef
```

A machine-checked counterpart of a record's claim in a proof assistant.

## Import

```ts
import type { FormalRef } from 'universal-physics-tensor/atlas';
```

## Details

- A proof of the WRONG statement proves nothing about the physics, so the reference carries its `fidelity` — how anyone knows the formal statement says what the bridge says. `formally-proved` is derived from `kind` and `fidelity` and never set. A property and a cross-check are shown under their own labels and are not a proved bridge.

### TypeScript signatures

```ts
interface FormalRef
```

## Public Members

<a id="member-system"></a>
- `readonly system: "lean4-physjs" | "lean4-physlib" | "other"` — *Unverified: no doc comment*
<a id="member-statement"></a>
- `readonly statement: string` — The formal statement's name or text, as it appears in `system`.
<a id="member-version"></a>
- `readonly version: string` — The library version or commit the statement was checked against.
<a id="member-axioms"></a>
- `readonly axioms: readonly string[]` — Axioms the proof depends on beyond the system's core.
<a id="member-fidelity"></a>
- `readonly fidelity: FormalFidelity` — *Unverified: no doc comment*
<a id="member-kind"></a>
- `readonly kind: "bridge" | "cross-check" | "derivation-step" | "limit" | "property" | "reduction"` — *Unverified: no doc comment*
<a id="member-url"></a>
- `readonly url: string` — Permalink to the theorem's source file at `version`'s commit.
<a id="member-covers"></a>
- `readonly covers: string` — What the statement certifies, and the limit of that certification. A reviewed reference's line contains `covers its statement only`.

## See Also

[`FormalFidelity`](FormalFidelity.md) · [`FormalRefKind`](FormalRefKind.md) · [`composeRelation`](composeRelation.md) · [`COMPOSITION_TABLE`](COMPOSITION_TABLE.md) · [`NO_COMPOSITE_CLAIM`](NO_COMPOSITE_CLAIM.md) · [`regimeHolds`](regimeHolds.md)

## Reference

- [Public API index](../../../API.md)
- [relations category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/relations/types.ts#L128`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/relations/types.ts#L128)

<!-- END GENERATED -->
