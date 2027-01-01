[Universal Physics Tensor Reference](../../index.md) / [diff](index.md) / PerihelionInput

# PerihelionInput

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/diff/bridge-specs.ts:54`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/diff/bridge-specs.ts#L54)

**Usage**

```ts
interface PerihelionInput
```

Inputs of PERIHELION_ADVANCE_DIFF: mass, semi-major axis, eccentricity, optional period.

## Import

```ts
import type { PerihelionInput } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface PerihelionInput
```

## Public Members

<a id="member-m-kg"></a>
- `readonly M_kg: number` — *Unverified: no doc comment*
<a id="member-a-m"></a>
- `readonly a_m: number` — *Unverified: no doc comment*
<a id="member-eccentricity"></a>
- `readonly eccentricity: number` — Orbital eccentricity, 0 ≤ e < 1. A bare `e` is the elementary charge, so it is not this key.
<a id="member-t-yr"></a>
- `readonly T_yr?: number` — *Unverified: no doc comment*

## See Also

[`DECOHERENCE_RATE_DIFF`](DECOHERENCE_RATE_DIFF.md) · [`DecoherenceInput`](DecoherenceInput.md) · [`DIFFERENTIABLE_RELATIONS`](DIFFERENTIABLE_RELATIONS.md) · [`HAWKING_TEMPERATURE_DIFF`](HAWKING_TEMPERATURE_DIFF.md) · [`HawkingInput`](HawkingInput.md) · [`PERIHELION_ADVANCE_DIFF`](PERIHELION_ADVANCE_DIFF.md)

## Reference

- [Public API index](../../../API.md)
- [diff category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/diff/bridge-specs.ts#L54`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/diff/bridge-specs.ts#L54)

<!-- END GENERATED -->
