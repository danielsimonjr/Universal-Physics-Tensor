[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / classifyProposal

# classifyProposal

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/composition/consequence.ts:67`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/composition/consequence.ts#L67)

**Usage**

```ts
classifyProposal(proposal, canonical)
```

Classify ONE derived proposal against the canonical registry. `entailed` iff some canonical equation with a `scalarAst` has the SAME target name AND SAME governing set AND a matching `normalForm`. Otherwise `novel-consequence`. There is NO contradiction signal — a differing normalForm for the same target is NOT a contradiction (design r2: E=mc² vs E=hf).

## Import

```ts
import { classifyProposal } from 'universal-physics-tensor';
```

## TypeScript Signatures

```ts
function classifyProposal(proposal: Pick<ProposedBridge, "target" | "governing" | "scalarAst" | "derivedFrom">, canonical?: readonly CanonicalEquation[]): { readonly signal: Exclude<ConsequenceSignal, "inconclusive">; readonly evidence: ConsequenceEvidence; }
```

## See Also

[`annotateConsequences`](annotateConsequences.md) · [`ConsequenceAnnotatedCandidate`](ConsequenceAnnotatedCandidate.md) · [`ConsequenceEvidence`](ConsequenceEvidence.md) · [`ConsequenceSignal`](ConsequenceSignal.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/consequence.ts#L67`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/composition/consequence.ts#L67)

<!-- END GENERATED -->
