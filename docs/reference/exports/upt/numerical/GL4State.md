[Universal Physics Tensor Reference](../../index.md) / [numerical](index.md) / GL4State

# GL4State

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/numerical/gl4-integrator.ts:49`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/numerical/gl4-integrator.ts#L49)

**Usage**

```ts
interface GL4State
```

Canonical (x, p) phase-space state for the geodesic flow on T*M.

## Import

```ts
import type { GL4State } from 'universal-physics-tensor';
```

## Details

- x^μ        — coordinate 4-vector   p_μ        — covariant momentum, p_μ = g_μν dx^ν/dτ
- Use covariant momentum p to express the canonical symplectic form ω = dp_μ ∧ dx^μ preserved by the GL4 flow.

## TypeScript Signatures

```ts
interface GL4State
```

## Public Members

<a id="member-x"></a>
- `readonly x: readonly number[]` — Coordinate 4-vector x^μ.
<a id="member-p"></a>
- `readonly p: readonly number[]` — Covariant momentum p_μ = g_μν v^ν.

## See Also

[`GL4Options`](GL4Options.md) · [`GL4Snapshot`](GL4Snapshot.md) · [`integrateGeodesicGL4`](integrateGeodesicGL4.md) · [`bianchiResidual`](bianchiResidual.md) · [`checkKillingEquation`](checkKillingEquation.md) · [`ChristoffelAccess`](ChristoffelAccess.md)

## Reference

- [Public API index](../../../API.md)
- [numerical category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/numerical/gl4-integrator.ts#L49`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/numerical/gl4-integrator.ts#L49)

<!-- END GENERATED -->
