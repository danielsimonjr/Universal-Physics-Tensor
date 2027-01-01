[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / RegimeAttributes

# RegimeAttributes

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/composition/quantity.ts:40`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/quantity.ts#L40)

**Usage**

```ts
interface RegimeAttributes
```

Sparse regime attributes — the classification axes demoted from container dimensions to node attributes. Values + the gated flags live in the `axes.ts` registry.

## Import

```ts
import type { RegimeAttributes } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface RegimeAttributes
```

## Public Members

<a id="member-scale"></a>
- `readonly scale?: ScaleAxis` — *Unverified: no doc comment*
<a id="member-force"></a>
- `readonly force?: ForceAxis` — *Unverified: no doc comment*
<a id="member-information"></a>
- `readonly information?: InformationAxis` — *Unverified: no doc comment*
<a id="member-symmetry"></a>
- `readonly symmetry?: SymmetryAxis` — Symmetry class — first-class 2026-07-05; ungated until the audit earns it.
<a id="member-topology"></a>
- `readonly topology?: TopologyAxis` — Topological invariant type — populates the Topology axis; ungated until the audit.
<a id="member-statistics"></a>
- `readonly statistics?: StatisticsAxis` — Quantum statistics (the 7th axis); ungated until the audit confirms independent discrimination.

## See Also

[`Quantity`](Quantity.md) · [`regimesDiffer`](regimesDiffer.md) · [`adjudicationFor`](adjudicationFor.md) · [`ADJUDICATIONS`](ADJUDICATIONS.md) · [`AliasDisposition`](AliasDisposition.md) · [`analyzeUserEquation`](analyzeUserEquation.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/quantity.ts#L40`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/quantity.ts#L40)

<!-- END GENERATED -->
