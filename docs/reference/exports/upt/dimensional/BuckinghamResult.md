[Universal Physics Tensor Reference](../../index.md) / [dimensional](index.md) / BuckinghamResult

# BuckinghamResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/dimensional/buckingham.ts:61`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/buckingham.ts#L61)

**Usage**

```ts
interface BuckinghamResult
```

Result of buckinghamPi.

## Import

```ts
import type { BuckinghamResult } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface BuckinghamResult
```

## Public Members

<a id="member-variables"></a>
- `readonly variables: readonly string[]` — *Unverified: no doc comment*
<a id="member-basedimensions"></a>
- `readonly baseDimensions: readonly string[]` — Base SI dimensions actually spanned by the inputs.
<a id="member-variablecount"></a>
- `readonly variableCount: number` — n — the number of variables.
<a id="member-rank"></a>
- `readonly rank: number` — r — the rank of the dimension matrix.
<a id="member-pigroupcount"></a>
- `readonly piGroupCount: number` — n − r — the number of independent dimensionless groups.
<a id="member-pigroups"></a>
- `readonly piGroups: readonly PiGroup[]` — *Unverified: no doc comment*
<a id="member-verdict"></a>
- `readonly verdict: BuckinghamVerdict` — *Unverified: no doc comment*

## See Also

[`buckinghamPi`](buckinghamPi.md) · [`BuckinghamVerdict`](BuckinghamVerdict.md) · [`DimensionalDeterminationResult`](DimensionalDeterminationResult.md) · [`dimensionallyDetermines`](dimensionallyDetermines.md) · [`DimensionalVariable`](DimensionalVariable.md) · [`PiGroup`](PiGroup.md)

## Reference

- [Public API index](../../../API.md)
- [dimensional category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/dimensional/buckingham.ts#L61`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/buckingham.ts#L61)

<!-- END GENERATED -->
