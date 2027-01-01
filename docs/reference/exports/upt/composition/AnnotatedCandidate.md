[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / AnnotatedCandidate

# AnnotatedCandidate

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** type · **Entry:** `.` · **Source:** [`src/composition/adjudication.ts:93`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/composition/adjudication.ts#L93)

**Usage**

```ts
type AnnotatedCandidate
```

A `VettedCandidate` with its recorded verdict attached, when the ledger has one for `a ≟ b`. The identification funnel (`rankDiscoveries`) never sees this — annotation is a command-layer concern (the epistemic firewall).

## Import

```ts
import type { AnnotatedCandidate } from 'universal-physics-tensor';
```

## TypeScript Signatures

```ts
type AnnotatedCandidate = VettedCandidate & {
  readonly adjudication?: CatalogAdjudication;
};
```

## See Also

[`adjudicationFor`](adjudicationFor.md) · [`ADJUDICATIONS`](ADJUDICATIONS.md) · [`annotateAdjudications`](annotateAdjudications.md) · [`candidateId`](candidateId.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/adjudication.ts#L93`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/composition/adjudication.ts#L93)

<!-- END GENERATED -->
