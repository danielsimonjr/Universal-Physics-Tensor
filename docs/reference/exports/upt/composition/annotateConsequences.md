[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / annotateConsequences

# annotateConsequences

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/composition/consequence.ts:185`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/composition/consequence.ts#L185)

**Usage**

```ts
annotateConsequences(candidates)
```

Annotate ranked candidates with their consequence signal. Order-preserving, 1:1 with the input; only candidates in a promising tier (`promising` or `promising-unchecked`) are classified (they are the only ones `deriveProposedBridges` processes). A promising candidate with no derived proposal is `inconclusive`. Generic over the input candidate type so it composes with other post-pass annotators (e.g. `annotateAdjudications`) without forgetting fields the caller already attached.

## Import

```ts
import { annotateConsequences } from 'universal-physics-tensor';
```

## TypeScript Signatures

```ts
function annotateConsequences<T extends VettedCandidate>(candidates: readonly T[]): readonly (T & { readonly consequence?: { readonly signal: ConsequenceSignal; readonly evidence: readonly ConsequenceEvidence[]; }; })[]
```

## See Also

[`classifyProposal`](classifyProposal.md) · [`ConsequenceAnnotatedCandidate`](ConsequenceAnnotatedCandidate.md) · [`ConsequenceEvidence`](ConsequenceEvidence.md) · [`ConsequenceSignal`](ConsequenceSignal.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/consequence.ts#L185`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/composition/consequence.ts#L185)

<!-- END GENERATED -->
