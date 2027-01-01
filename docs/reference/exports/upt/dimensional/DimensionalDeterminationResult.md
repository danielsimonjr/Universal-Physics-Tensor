[Universal Physics Tensor Reference](../../index.md) / [dimensional](index.md) / DimensionalDeterminationResult

# DimensionalDeterminationResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/dimensional/buckingham.ts:76`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/buckingham.ts#L76)

**Usage**

```ts
interface DimensionalDeterminationResult
```

Result of dimensionallyDetermines.

## Import

```ts
import type { DimensionalDeterminationResult } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface DimensionalDeterminationResult
```

## Public Members

<a id="member-target"></a>
- `readonly target: string` — *Unverified: no doc comment*
<a id="member-governing"></a>
- `readonly governing: readonly string[]` — *Unverified: no doc comment*
<a id="member-determined"></a>
- `readonly determined: boolean` — True iff the target is fixed by the governing variables UP TO A DIMENSIONLESS CONSTANT (unique monomial).
<a id="member-monomial"></a>
- `readonly monomial?: Readonly<Record<string, number>>` — When determined: target = const · Π(governingⱼ ^ monomial[j]). The exponents may be rational (e.g. 0.5 for a √ law). Always read with `upToDimensionlessConstant` — the leading constant is NOT supplied.
<a id="member-uptodimensionlessconstant"></a>
- `readonly upToDimensionlessConstant?: true` — Always true when `monomial` is present — a standing reminder.
<a id="member-outsidegoverningspan"></a>
- `readonly outsideGoverningSpan: boolean` — True only when the target's dimension is not in the span of the governing variables, so a monomial needs dimensionful constants the inputs do not name. False when the governing variables are dimensionally dependent or leave more than one π-group: that failure is not a missing constant.
<a id="member-reason"></a>
- `readonly reason: string` — Plain-language reason for the verdict.

## See Also

[`buckinghamPi`](buckinghamPi.md) · [`BuckinghamResult`](BuckinghamResult.md) · [`BuckinghamVerdict`](BuckinghamVerdict.md) · [`dimensionallyDetermines`](dimensionallyDetermines.md) · [`DimensionalVariable`](DimensionalVariable.md) · [`PiGroup`](PiGroup.md)

## Reference

- [Public API index](../../../API.md)
- [dimensional category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/dimensional/buckingham.ts#L76`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/buckingham.ts#L76)

<!-- END GENERATED -->
