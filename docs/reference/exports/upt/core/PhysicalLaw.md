[Universal Physics Tensor Reference](../../index.md) / [core](index.md) / PhysicalLaw

# PhysicalLaw

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/core/types.ts:90`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/core/types.ts#L90)

**Usage**

```ts
interface PhysicalLaw
```

Known physical law representation

## Import

```ts
import type { PhysicalLaw } from 'universal-physics-tensor';
```

## TypeScript Signatures

```ts
interface PhysicalLaw
```

## Public Members

<a id="member-id"></a>
- `id: string` — Unique identifier
<a id="member-name"></a>
- `name: string` — Human-readable name
<a id="member-equation"></a>
- `equation: string` — Mathematical formulation (LaTeX)
<a id="member-scales"></a>
- `scales: PhysicalScale[]` — Applicable scales
<a id="member-forces"></a>
- `forces: Force[]` — Involved forces
<a id="member-symmetries"></a>
- `symmetries: Symmetry[]` — Required symmetries
<a id="member-confidence"></a>
- `confidence: number` — Confidence level (0-1)
<a id="member-informationmeasures"></a>
- `informationMeasures?: InformationMeasure[]` — Applicable information measures (optional)
<a id="member-dimensions"></a>
- `dimensions?: number[]` — Applicable spatial/spacetime dimensions (optional)
<a id="member-topologies"></a>
- `topologies?: number[]` — Applicable topological invariants (optional)
<a id="member-references"></a>
- `references?: string[]` — References to experimental validation

## See Also

[`BridgeEquation`](BridgeEquation.md) · [`EmergentPhenomenon`](EmergentPhenomenon.md) · [`Force`](Force.md) · [`InformationMeasure`](InformationMeasure.md) · [`PhysicalConstants`](PhysicalConstants.md) · [`PhysicalScale`](PhysicalScale.md)

## Reference

- [Public API index](../../../API.md)
- [core category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/core/types.ts#L90`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/core/types.ts#L90)

<!-- END GENERATED -->
