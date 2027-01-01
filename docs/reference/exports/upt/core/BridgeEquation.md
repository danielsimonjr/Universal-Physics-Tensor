[Universal Physics Tensor Reference](../../index.md) / [core](index.md) / BridgeEquation

# BridgeEquation

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/core/types.ts:128`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/core/types.ts#L128)

**Usage**

```ts
interface BridgeEquation
```

Bridge equation connecting different regimes

## Import

```ts
import type { BridgeEquation } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface BridgeEquation
```

## Public Members

<a id="member-id"></a>
- `id: string` — Unique identifier
<a id="member-name"></a>
- `name: string` — Name
<a id="member-source"></a>
- `source: TensorIndices` — Source regime indices
<a id="member-target"></a>
- `target: TensorIndices` — Target regime indices
<a id="member-equation"></a>
- `equation: string` — Mathematical formulation
<a id="member-confidence"></a>
- `confidence: number` — Theoretical confidence (0-1)
<a id="member-validated"></a>
- `validated: boolean` — Experimental validation status
<a id="member-description"></a>
- `description: string` — Context and description

## See Also

[`EmergentPhenomenon`](EmergentPhenomenon.md) · [`Force`](Force.md) · [`InformationMeasure`](InformationMeasure.md) · [`PhysicalConstants`](PhysicalConstants.md) · [`PhysicalLaw`](PhysicalLaw.md) · [`PhysicalScale`](PhysicalScale.md)

## Reference

- [Public API index](../../../API.md)
- [core category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/core/types.ts#L128`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/core/types.ts#L128)

<!-- END GENERATED -->
