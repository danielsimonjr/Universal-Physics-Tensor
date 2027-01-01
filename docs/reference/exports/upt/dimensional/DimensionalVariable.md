[Universal Physics Tensor Reference](../../index.md) / [dimensional](index.md) / DimensionalVariable

# DimensionalVariable

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/dimensional/buckingham.ts:35`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/buckingham.ts#L35)

**Usage**

```ts
interface DimensionalVariable
```

A named physical quantity with a dimension — the enumerator's input. Structurally satisfied by a composition `Quantity`.

## Import

```ts
import type { DimensionalVariable } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface DimensionalVariable
```

## Public Members

<a id="member-identity"></a>
- `readonly identity?: string` — Physical meaning when a formula name is shared by distinct observables.
<a id="member-name"></a>
- `readonly name: string` — *Unverified: no doc comment*
<a id="member-symbol"></a>
- `readonly symbol?: string` — Equation-local mathematical symbol, when declared.
<a id="member-dim"></a>
- `readonly dim: Dimension` — *Unverified: no doc comment*

## See Also

[`buckinghamPi`](buckinghamPi.md) · [`BuckinghamResult`](BuckinghamResult.md) · [`BuckinghamVerdict`](BuckinghamVerdict.md) · [`DimensionalDeterminationResult`](DimensionalDeterminationResult.md) · [`dimensionallyDetermines`](dimensionallyDetermines.md) · [`PiGroup`](PiGroup.md)

## Reference

- [Public API index](../../../API.md)
- [dimensional category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/dimensional/buckingham.ts#L35`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/buckingham.ts#L35)

<!-- END GENERATED -->
