[Universal Physics Tensor Reference](../../index.md) / [numerical](index.md) / ChristoffelAccess

# ChristoffelAccess

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** type · **Entry:** `.` · **Source:** [`src/numerical/killing.ts:85`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/numerical/killing.ts#L85)

**Usage**

```ts
type ChristoffelAccess
```

Layout-agnostic Christoffel accessor.

## Import

```ts
import type { ChristoffelAccess } from 'universal-physics-tensor';
```

## Details

- Nested and flat arrays can both implement this accessor. Use `christoffelAt(x)(λ, μ, ν)` to read a component independently of the underlying storage layout.

### TypeScript signatures

```ts
type ChristoffelAccess = (lambda: number, mu: number, nu: number) => number;
```

## See Also

[`checkKillingEquation`](checkKillingEquation.md) · [`ChristoffelAtFn`](ChristoffelAtFn.md) · [`evaluateConservedCharge`](evaluateConservedCharge.md) · [`KillingEquationCheck`](KillingEquationCheck.md) · [`KillingEquationOptions`](KillingEquationOptions.md) · [`KillingFn`](KillingFn.md)

## Reference

- [Public API index](../../../API.md)
- [numerical category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/numerical/killing.ts#L85`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/numerical/killing.ts#L85)

<!-- END GENERATED -->
