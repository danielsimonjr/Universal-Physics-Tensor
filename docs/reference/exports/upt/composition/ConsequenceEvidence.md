[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / ConsequenceEvidence

# ConsequenceEvidence

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/composition/consequence.ts:32`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/consequence.ts#L32)

**Usage**

```ts
interface ConsequenceEvidence
```

The evidence behind one consequence signal: the derived claim and any canonical match.

## Import

```ts
import type { ConsequenceEvidence } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface ConsequenceEvidence
```

## Public Members

<a id="member-target"></a>
- `readonly target: string` — *Unverified: no doc comment*
<a id="member-governing"></a>
- `readonly governing: readonly string[]` — *Unverified: no doc comment*
<a id="member-derivednormalform"></a>
- `readonly derivedNormalForm: string` — *Unverified: no doc comment*
<a id="member-canonicalmatch"></a>
- `readonly canonicalMatch: string | null` — The id of the canonical equation whose normalForm matched, or null.
<a id="member-sourceequationids"></a>
- `readonly sourceEquationIds: readonly [string, string]` — *Unverified: no doc comment*

## See Also

[`annotateConsequences`](annotateConsequences.md) · [`classifyProposal`](classifyProposal.md) · [`ConsequenceAnnotatedCandidate`](ConsequenceAnnotatedCandidate.md) · [`ConsequenceSignal`](ConsequenceSignal.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/consequence.ts#L32`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/consequence.ts#L32)

<!-- END GENERATED -->
