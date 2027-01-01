[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / ConsequenceAnnotatedCandidate

# ConsequenceAnnotatedCandidate

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** type · **Entry:** `.` · **Source:** [`src/composition/consequence.ts:45`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/consequence.ts#L45)

**Usage**

```ts
type ConsequenceAnnotatedCandidate
```

A vetted candidate, plus its optional consequence signal and evidence.

## Import

```ts
import type { ConsequenceAnnotatedCandidate } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
type ConsequenceAnnotatedCandidate = VettedCandidate & {
  readonly consequence?: {
    readonly signal: ConsequenceSignal;
    readonly evidence: readonly ConsequenceEvidence[];
  };
};
```

## See Also

[`annotateConsequences`](annotateConsequences.md) · [`classifyProposal`](classifyProposal.md) · [`ConsequenceEvidence`](ConsequenceEvidence.md) · [`ConsequenceSignal`](ConsequenceSignal.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/consequence.ts#L45`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/consequence.ts#L45)

<!-- END GENERATED -->
