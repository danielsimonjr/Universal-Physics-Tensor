[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / describeGrounding

# describeGrounding

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/composition/grounding.ts:72`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/composition/grounding.ts#L72)

**Usage**

```ts
describeGrounding(c, consequence)
```

Derive the grounding ledger from a candidate's existing falsifier results. `consequence` is the optional consequence-annotation signal (from `annotateConsequences`); omit it when the consequence layer did not run.

## Import

```ts
import { describeGrounding } from 'universal-physics-tensor';
```

## Details

- Designed for `promising` candidates (the ones a PI reviews), but honest for any candidate: it never reports a gate as `passed` unless it actually ran and the candidate survived it.

## TypeScript Signatures

```ts
function describeGrounding(c: VettedCandidate, consequence?: ConsequenceSignal): CandidateGrounding
```

## See Also

[`CandidateGrounding`](CandidateGrounding.md) · [`adjudicationFor`](adjudicationFor.md) · [`ADJUDICATIONS`](ADJUDICATIONS.md) · [`AliasDisposition`](AliasDisposition.md) · [`analyzeUserEquation`](analyzeUserEquation.md) · [`AnalyzeUserEquationOptions`](AnalyzeUserEquationOptions.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/grounding.ts#L72`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/composition/grounding.ts#L72)

<!-- END GENERATED -->
