[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / Quantity

# Quantity

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/composition/quantity.ts:62`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/quantity.ts#L62)

**Usage**

```ts
interface Quantity
```

A node in the composition graph: a physical quantity.

## Import

```ts
import type { Quantity } from 'universal-physics-tensor';
```

## Details

- `name` is the canonical graph identity (junction matching is by name or by explicit `QuantityIdentification`); `symbol` is display only. `dim` is the exact SI dimension used by the dimension-functor check at composition junctions.

### TypeScript signatures

```ts
interface Quantity
```

## Public Members

<a id="member-identity"></a>
- `readonly identity?: string` — Physical identity of this port when its formula name is ambiguous.
<a id="member-name"></a>
- `readonly name: string` — Canonical graph identity, e.g. 'temperature', 'schwarzschild-radius'.
<a id="member-symbol"></a>
- `readonly symbol: string` — Display symbol, e.g. 'T_H', 'r_s'.
<a id="member-dim"></a>
- `readonly dim: Dimension` — Exact SI dimension (ℤ⁷ exponent vector).
<a id="member-attributes"></a>
- `readonly attributes: RegimeAttributes` — Sparse regime attributes — only what is known.

## See Also

[`RegimeAttributes`](RegimeAttributes.md) · [`regimesDiffer`](regimesDiffer.md) · [`adjudicationFor`](adjudicationFor.md) · [`ADJUDICATIONS`](ADJUDICATIONS.md) · [`AliasDisposition`](AliasDisposition.md) · [`analyzeUserEquation`](analyzeUserEquation.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/quantity.ts#L62`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/quantity.ts#L62)

<!-- END GENERATED -->
