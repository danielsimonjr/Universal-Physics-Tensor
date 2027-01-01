[Universal Physics Tensor Reference](../../index.md) / [dimensional](index.md) / dimensionallyDetermines

# dimensionallyDetermines

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/dimensional/buckingham.ts:248`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/buckingham.ts#L248)

**Usage**

```ts
dimensionallyDetermines(target, governing)
```

Does the governing set fix the target UP TO A DIMENSIONLESS CONSTANT?

## Import

```ts
import { dimensionallyDetermines } from 'universal-physics-tensor';
```

## Details

- True iff the governing variables are dimensionally independent and the target's dimension lies in their span — equivalently, the full set has exactly one π-group and the governing set has none. When determined, returns the (possibly rational) monomial exponents such that target = const · Π(governingⱼ ^ monomial[j]). The constant is NOT supplied — dimensional analysis cannot.

### TypeScript signatures

```ts
function dimensionallyDetermines(target: DimensionalVariable, governing: readonly DimensionalVariable[]): DimensionalDeterminationResult
```

## See Also

[`buckinghamPi`](buckinghamPi.md) · [`BuckinghamResult`](BuckinghamResult.md) · [`BuckinghamVerdict`](BuckinghamVerdict.md) · [`DimensionalDeterminationResult`](DimensionalDeterminationResult.md) · [`DimensionalVariable`](DimensionalVariable.md) · [`PiGroup`](PiGroup.md)

## Reference

- [Public API index](../../../API.md)
- [dimensional category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/dimensional/buckingham.ts#L248`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/buckingham.ts#L248)

<!-- END GENERATED -->
