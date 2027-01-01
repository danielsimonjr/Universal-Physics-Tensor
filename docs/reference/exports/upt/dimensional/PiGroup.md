[Universal Physics Tensor Reference](../../index.md) / [dimensional](index.md) / PiGroup

# PiGroup

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/dimensional/buckingham.ts:47`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/buckingham.ts#L47)

**Usage**

```ts
interface PiGroup
```

A dimensionless power-product of the input variables (integer exponents; the conventional form). No value — π-groups carry FORM, not magnitude.

## Import

```ts
import type { PiGroup } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface PiGroup
```

## Public Members

<a id="member-exponents"></a>
- `readonly exponents: Readonly<Record<string, number>>` — Integer exponent of each variable in this dimensionless product.
<a id="member-formula"></a>
- `readonly formula: string` — Display form, e.g. `period^2 · gravity · length^-1`.

## See Also

[`buckinghamPi`](buckinghamPi.md) · [`BuckinghamResult`](BuckinghamResult.md) · [`BuckinghamVerdict`](BuckinghamVerdict.md) · [`DimensionalDeterminationResult`](DimensionalDeterminationResult.md) · [`dimensionallyDetermines`](dimensionallyDetermines.md) · [`DimensionalVariable`](DimensionalVariable.md)

## Reference

- [Public API index](../../../API.md)
- [dimensional category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/dimensional/buckingham.ts#L47`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/buckingham.ts#L47)

<!-- END GENERATED -->
