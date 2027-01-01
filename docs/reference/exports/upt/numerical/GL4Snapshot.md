[Universal Physics Tensor Reference](../../index.md) / [numerical](index.md) / GL4Snapshot

# GL4Snapshot

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/numerical/gl4-integrator.ts:64`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/numerical/gl4-integrator.ts#L64)

**Usage**

```ts
interface GL4Snapshot
```

Per-step snapshot recorded by the integrator. `v` (the contravariant 4-velocity v^μ = g^{μν} p_ν) is declared optional and is never emitted: no option asks for it, and nothing in `src/` reads it. It stays so a caller's own snapshot type can carry one.

## Import

```ts
import type { GL4Snapshot } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface GL4Snapshot
```

## Public Members

<a id="member-tau"></a>
- `readonly tau: number` — *Unverified: no doc comment*
<a id="member-x"></a>
- `readonly x: readonly number[]` — *Unverified: no doc comment*
<a id="member-p"></a>
- `readonly p: readonly number[]` — *Unverified: no doc comment*
<a id="member-v"></a>
- `readonly v?: readonly number[]` — *Unverified: no doc comment*

## See Also

[`GL4Options`](GL4Options.md) · [`GL4State`](GL4State.md) · [`integrateGeodesicGL4`](integrateGeodesicGL4.md) · [`bianchiResidual`](bianchiResidual.md) · [`checkKillingEquation`](checkKillingEquation.md) · [`ChristoffelAccess`](ChristoffelAccess.md)

## Reference

- [Public API index](../../../API.md)
- [numerical category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/numerical/gl4-integrator.ts#L64`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/numerical/gl4-integrator.ts#L64)

<!-- END GENERATED -->
