[Universal Physics Tensor Reference](../../index.md) / [core](index.md) / TensorConfig

# TensorConfig

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/core/types.ts:55`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/core/types.ts#L55)

**Usage**

```ts
interface TensorConfig
```

Tensor configuration for initialization

## Import

```ts
import type { TensorConfig } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface TensorConfig
```

## Public Members

<a id="member-rank"></a>
- `rank: 3 | 4 | 5 | 6` — Tensor rank (3-6)
<a id="member-scales"></a>
- `scales: PhysicalScale[]` — Physical scales to include
<a id="member-forces"></a>
- `forces: Force[]` — Forces to include
<a id="member-symmetries"></a>
- `symmetries?: Symmetry[]` — Symmetries to consider
<a id="member-informationmeasures"></a>
- `informationMeasures?: InformationMeasure[]` — Information measures to track
<a id="member-sparse"></a>
- `sparse?: boolean` — Enable sparse representation for memory efficiency

## See Also

[`BridgeEquation`](BridgeEquation.md) · [`EmergentPhenomenon`](EmergentPhenomenon.md) · [`Force`](Force.md) · [`InformationMeasure`](InformationMeasure.md) · [`PhysicalConstants`](PhysicalConstants.md) · [`PhysicalLaw`](PhysicalLaw.md)

## Reference

- [Public API index](../../../API.md)
- [core category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/core/types.ts#L55`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/core/types.ts#L55)

<!-- END GENERATED -->
