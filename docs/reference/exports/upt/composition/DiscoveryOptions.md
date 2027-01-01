[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / DiscoveryOptions

# DiscoveryOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/composition/discovery.ts:289`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/composition/discovery.ts#L289)

**Usage**

```ts
interface DiscoveryOptions
```

Options for the discovery loop.

## Import

```ts
import type { DiscoveryOptions } from 'universal-physics-tensor';
```

## TypeScript Signatures

```ts
interface DiscoveryOptions
```

## Public Members

<a id="member-includesubstitutions"></a>
- `readonly includeSubstitutions?: boolean` — Evaluate direct downstream substitutions at coherent operating points.
<a id="member-substitutionscenarios"></a>
- `readonly substitutionScenarios?: Readonly<Record<string, SubstitutionScenario>>` — Explicit scenarios keyed by edge ID. Replaces the built-in scenarios when supplied.
<a id="member-groundtruth"></a>
- `readonly groundTruth?: Readonly<Record<string, number>>` — Numeric anchor for the consistency check (and the closure unlock). Default `{ mass: M_sun }` — the pre-registered retrodiction anchor.
<a id="member-identifications"></a>
- `readonly identifications?: readonly QuantityIdentification[]` — Extra identifications honored as the baseline (default registered).
<a id="member-maxordersofmagnitude"></a>
- `readonly maxOrdersOfMagnitude?: number` — Max orders of magnitude two identified quantities may differ before the identification is falsified as a `magnitude-clash`. Default {@link DEFAULT_MAX_ORDERS_OF_MAGNITUDE} — generous enough for O(1) dimensionless prefactors and unit-convention slack, strict enough to kill the scale-clash decoys.
<a id="member-representativevalues"></a>
- `readonly representativeValues?: Readonly<Record<string, RepresentativeValue>>` — Sourced order-of-magnitude values for the gate (default `REPRESENTATIVE_VALUES`). Injectable for testing and so the future canonical-equation registry can supply them centrally.
<a id="member-quantityattributes"></a>
- `readonly quantityAttributes?: ReadonlyMap<string, RegimeAttributes>` — Registry-only `scale`/`force`/`information` attributes by quantity name, for the D1 axis-compatibility gate (default: every centralized `Quantity.attributes`). Injectable for testing — never canonical per-equation stamps (Option-A resolution).

## See Also

[`rankDiscoveries`](rankDiscoveries.md) · [`VettedCandidate`](VettedCandidate.md) · [`adjudicationFor`](adjudicationFor.md) · [`ADJUDICATIONS`](ADJUDICATIONS.md) · [`AliasDisposition`](AliasDisposition.md) · [`analyzeUserEquation`](analyzeUserEquation.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/discovery.ts#L289`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/composition/discovery.ts#L289)

<!-- END GENERATED -->
