[Universal Physics Tensor Reference](../../index.md) / [numerical](index.md) / KillingMetricFn

# KillingMetricFn

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** type · **Entry:** `.` · **Source:** [`src/numerical/killing.ts:74`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/numerical/killing.ts#L74)

**Usage**

```ts
type KillingMetricFn
```

A covariant metric closure for the Killing checks: `g(x)[μ][ν] = g_{μν}(x)`, nested.

## Import

```ts
import type { KillingMetricFn } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
type KillingMetricFn = (x: ReadonlyArray<number>) => number[][];
```

## See Also

[`checkKillingEquation`](checkKillingEquation.md) · [`ChristoffelAccess`](ChristoffelAccess.md) · [`ChristoffelAtFn`](ChristoffelAtFn.md) · [`evaluateConservedCharge`](evaluateConservedCharge.md) · [`KillingEquationCheck`](KillingEquationCheck.md) · [`KillingEquationOptions`](KillingEquationOptions.md)

## Reference

- [Public API index](../../../API.md)
- [numerical category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/numerical/killing.ts#L74`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/numerical/killing.ts#L74)

<!-- END GENERATED -->
