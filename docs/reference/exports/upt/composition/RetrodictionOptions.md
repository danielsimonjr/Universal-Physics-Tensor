[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / RetrodictionOptions

# RetrodictionOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/composition/retrodiction.ts:106`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/retrodiction.ts#L106)

**Usage**

```ts
interface RetrodictionOptions
```

Options for the harness.

## Import

```ts
import type { RetrodictionOptions } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface RetrodictionOptions
```

## Public Members

<a id="member-identifications"></a>
- `readonly identifications?: readonly QuantityIdentification[]` — Identifications honored in forward evaluation (default registered).
<a id="member-includeroutes"></a>
- `readonly includeRoutes?: boolean` — Include the evaluated edge and identification provenance for each prediction.
<a id="member-tolerance"></a>
- `readonly tolerance?: number` — Relative-spread tolerance for `consistent` (default 1e-6).
<a id="member-references"></a>
- `readonly references?: Readonly<Record<string, number>>` — External (textbook) values to score recovered nodes against.
<a id="member-referencetolerance"></a>
- `readonly referenceTolerance?: number` — Relative-error tolerance for reference scoring (default 1e-3).

## See Also

[`RecoveryStep`](RecoveryStep.md) · [`retrodict`](retrodict.md) · [`RetrodictionOutcome`](RetrodictionOutcome.md) · [`RetrodictionPrediction`](RetrodictionPrediction.md) · [`RetrodictionRefusal`](RetrodictionRefusal.md) · [`RetrodictionReport`](RetrodictionReport.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/retrodiction.ts#L106`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/retrodiction.ts#L106)

<!-- END GENERATED -->
