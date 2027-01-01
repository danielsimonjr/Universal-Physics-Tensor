[Universal Physics Tensor Reference](../../index.md) / [numerical](index.md) / PerihelionResult

# PerihelionResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/numerical/perihelion-finder.ts:49`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/numerical/perihelion-finder.ts#L49)

**Usage**

```ts
interface PerihelionResult
```

Result of `findPerihelion`: the τ at the radial turning point, the interpolated 4-coordinate, and the orbital phase `phi = x[3]`.

## Import

```ts
import type { PerihelionResult } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface PerihelionResult
```

## Public Members

<a id="member-tau"></a>
- `readonly tau: number` — Proper time at the perihelion.
<a id="member-x"></a>
- `readonly x: readonly number[]` — Interpolated 4-coordinate x^μ at τ_perihelion.
<a id="member-phi"></a>
- `readonly phi: number` — Orbital phase φ = x[3] at τ_perihelion.

## See Also

[`findPerihelion`](findPerihelion.md) · [`FindPerihelionOptions`](FindPerihelionOptions.md) · [`bianchiResidual`](bianchiResidual.md) · [`checkKillingEquation`](checkKillingEquation.md) · [`ChristoffelAccess`](ChristoffelAccess.md) · [`ChristoffelAtFn`](ChristoffelAtFn.md)

## Reference

- [Public API index](../../../API.md)
- [numerical category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/numerical/perihelion-finder.ts#L49`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/numerical/perihelion-finder.ts#L49)

<!-- END GENERATED -->
