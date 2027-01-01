[Universal Physics Tensor Reference](../../index.md) / [core](index.md) / InformationMeasure

# InformationMeasure

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** type · **Entry:** `.` · **Source:** [`src/core/types.ts:46`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/core/types.ts#L46)

**Usage**

```ts
type InformationMeasure
```

Information-theoretic measures used to classify catalog entries that touch the information ↔ geometry bridge axis.

## Import

```ts
import type { InformationMeasure } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
type InformationMeasure =
  | 'vonNeumann'     // Quantum entropy: S = -Tr(ρ log ρ)
  | 'shannon'        // Classical entropy: H = -Σ p log p
  | 'kolmogorov'     // Algorithmic complexity
  | 'quantumDiscord';
```

## See Also

[`BridgeEquation`](BridgeEquation.md) · [`EmergentPhenomenon`](EmergentPhenomenon.md) · [`Force`](Force.md) · [`PhysicalConstants`](PhysicalConstants.md) · [`PhysicalLaw`](PhysicalLaw.md) · [`PhysicalScale`](PhysicalScale.md)

## Reference

- [Public API index](../../../API.md)
- [core category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/core/types.ts#L46`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/core/types.ts#L46)

<!-- END GENERATED -->
