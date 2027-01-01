[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / CandidateGrounding

# CandidateGrounding

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/composition/grounding.ts:24`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/grounding.ts#L24)

**Usage**

```ts
interface CandidateGrounding
```

The epistemic-grounding ledger for one discovery candidate.

## Import

```ts
import type { CandidateGrounding } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface CandidateGrounding
```

## Public Members

<a id="member-passed"></a>
- `readonly passed: readonly string[]` — Gates that ran a real comparison AND the candidate survived.
<a id="member-gaps"></a>
- `readonly gaps: readonly string[]` — Gates that could NOT test the candidate, or produced an unadjudicated result.
<a id="member-mechanismtested"></a>
- `readonly mechanismTested: false` — Honest ceiling — no mechanism test has run. This is PERMANENT for a dimensional discovery candidate, not a placeholder: axis-compatibility is a regime PROXY, and `entailed` (the strongest available signal — the consequence re-derives a known canonical law) is a structural-consequence check, not a mechanism test. A dedicated mechanism-proxy gate was assessed 2026-07-04 and found NOT buildable without fabricating coupling physics the catalog does not have (Phase 2 grounding; see the PI-instrument Phase 2 not-build note). Real mechanism lives in the ESTABLISHED-bridge world (`upt confront`), not in candidate space. The field stays for honesty (the ceiling is never a silent omission) and for the constructive path: growing the canonical registry so `entailed` stops abstaining.
<a id="member-datatested"></a>
- `readonly dataTested: false` — Honest ceiling — this candidate is not confronted with real data. This is PERMANENT for a dimensional discovery candidate, not a placeholder: a cross-cluster dimensional identification is a coincidence review surface (0/8 ever adjudicated genuine) with no implied observable to measure. Data confrontation lives in the ESTABLISHED-bridge world (`upt confront`), which the evidence-spine work grows. The scientific loop is closed not by confronting candidates but by the FIREWALL: a candidate must graduate to an established bridge (human review + citation) before it can be data-tested. A propose→confront loop over candidates was assessed 2026-07-04 (PI-instrument Phase 3) and found to have no confrontable target — the honest boundary is that candidates are unconfrontable until promoted. The field stays for honesty and flips only for a candidate that is `entailed` into (or graduates to) a data-confronted relation.

## See Also

[`describeGrounding`](describeGrounding.md) · [`adjudicationFor`](adjudicationFor.md) · [`ADJUDICATIONS`](ADJUDICATIONS.md) · [`AliasDisposition`](AliasDisposition.md) · [`analyzeUserEquation`](analyzeUserEquation.md) · [`annotateAdjudications`](annotateAdjudications.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/grounding.ts#L24`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/grounding.ts#L24)

<!-- END GENERATED -->
