[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / CandidateSubstitution

# CandidateSubstitution

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/composition/candidate-substitution.ts:24`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/candidate-substitution.ts#L24)

**Usage**

```ts
interface CandidateSubstitution
```

One directional substitution into a consuming relation.

## Import

```ts
import type { CandidateSubstitution } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface CandidateSubstitution
```

## Public Members

<a id="member-edgeid"></a>
- `readonly edgeId: string` — *Unverified: no doc comment*
<a id="member-target"></a>
- `readonly target: string` — *Unverified: no doc comment*
<a id="member-from"></a>
- `readonly from: string` — *Unverified: no doc comment*
<a id="member-to"></a>
- `readonly to: string` — *Unverified: no doc comment*
<a id="member-status"></a>
- `readonly status: "abstained" | "evaluated" | "refused"` — Outcome at the specified operating point.
<a id="member-scenario"></a>
- `readonly scenario?: string` — *Unverified: no doc comment*
<a id="member-inputs"></a>
- `readonly inputs: Readonly<Record<string, { readonly value: number; readonly unit: string; readonly source: string; }>>` — Actual values passed to the evaluator, in the edge's input units.
<a id="member-reason"></a>
- `readonly reason?: string` — *Unverified: no doc comment*
<a id="member-baselineinput"></a>
- `readonly baselineInput?: { readonly value: number; readonly unit: string; readonly source: string; }` — Original value of the substituted input, in the same edge unit.
<a id="member-baselineprediction"></a>
- `readonly baselinePrediction?: { readonly value: number; readonly unit: string; }` — Prediction at the operating point before replacement.
<a id="member-prediction"></a>
- `readonly prediction?: { readonly value: number; readonly unit: string; }` — *Unverified: no doc comment*

## See Also

[`SubstitutionScenario`](SubstitutionScenario.md) · [`adjudicationFor`](adjudicationFor.md) · [`ADJUDICATIONS`](ADJUDICATIONS.md) · [`AliasDisposition`](AliasDisposition.md) · [`analyzeUserEquation`](analyzeUserEquation.md) · [`annotateAdjudications`](annotateAdjudications.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/candidate-substitution.ts#L24`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/candidate-substitution.ts#L24)

<!-- END GENERATED -->
