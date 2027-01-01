[Universal Physics Tensor Reference](../../index.md) / [numerical](index.md) / KillingFn

# KillingFn

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** type · **Entry:** `.` · **Source:** [`src/numerical/killing.ts:72`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/numerical/killing.ts#L72)

**Usage**

```ts
type KillingFn
```

A Killing-field factory: returns the field ξ^μ(x) as a function of the 4-position.

## Import

```ts
import type { KillingFn } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
type KillingFn = () => (x: Vec4) => Vec4;
```

## See Also

[`checkKillingEquation`](checkKillingEquation.md) · [`ChristoffelAccess`](ChristoffelAccess.md) · [`ChristoffelAtFn`](ChristoffelAtFn.md) · [`evaluateConservedCharge`](evaluateConservedCharge.md) · [`KillingEquationCheck`](KillingEquationCheck.md) · [`KillingEquationOptions`](KillingEquationOptions.md)

## Reference

- [Public API index](../../../API.md)
- [numerical category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/numerical/killing.ts#L72`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/numerical/killing.ts#L72)

<!-- END GENERATED -->
