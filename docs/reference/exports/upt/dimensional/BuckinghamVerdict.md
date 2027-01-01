[Universal Physics Tensor Reference](../../index.md) / [dimensional](index.md) / BuckinghamVerdict

# BuckinghamVerdict

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** type · **Entry:** `.` · **Source:** [`src/dimensional/buckingham.ts:55`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/buckingham.ts#L55)

**Usage**

```ts
type BuckinghamVerdict
```

The dimensional closure of a variable set.

## Import

```ts
import type { BuckinghamVerdict } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
type BuckinghamVerdict =
  | 'dimensionally-independent' // 0 π-groups: no dimensionless product exists
  | 'single-invariant' // 1 π-group: one dimensionless invariant
  | 'multiple-invariants';
```

## See Also

[`buckinghamPi`](buckinghamPi.md) · [`BuckinghamResult`](BuckinghamResult.md) · [`DimensionalDeterminationResult`](DimensionalDeterminationResult.md) · [`dimensionallyDetermines`](dimensionallyDetermines.md) · [`DimensionalVariable`](DimensionalVariable.md) · [`PiGroup`](PiGroup.md)

## Reference

- [Public API index](../../../API.md)
- [dimensional category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/dimensional/buckingham.ts#L55`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/buckingham.ts#L55)

<!-- END GENERATED -->
