# Discovery hardening by dependency

**Premise served:** UPT's promise is *bridge-equation discovery through tensor
formalism*. Three deficits are documented in the repo's own research corpus:

1. **Structural precision ceiling** — the funnel's falsifiers (dimension +
   magnitude) cannot see mechanism; every adjudication round to date scored
   **0 of 8 candidates genuine** (`docs/research/discovery-precision-calibration.md`,
   `proposed-equations-adjudication.md`, `orphan-connector-adjudication.md`).
2. **Thin empirical spine** — 3 of 44 bridges data-confronted; the scorecard
   concedes the data column is "the only real credibility signal"
   (`docs/research/Bridge-Priority-Scorecard.md`, `upt coverage`).
3. **Decorative formalism** — of the rank-6 tensor's axes, only *dimension*
   does inference work; of Π = L + B + E, the E layer has types but no
   machinery (`upt map`: 23 components, 20 isolated bridges — "a hub-and-spoke
   star", `docs/research/Catalog-Linkage-Map.md`).

## Program invariants (bind every phase)

- **Epistemic firewall preserved.** No machine verdict ever mutates the
  catalog or graphs. Adjudications annotate discovery *output*; promotion to
  the catalog remains a human act (`promoteProposal` + physicist review).
- **Benchmark-gated funnel changes.** After Phase 1 lands the calibration
  benchmark, no discovery/vetting change merges without running it: known-true
  recall must not regress; adjudicated decoys must not resurface as promising;
  canonical-only `contradictory = 0` must hold.
- **Zero hard deps; graceful peer degradation** (repo invariant).
- **Per-release Design + Adam/Eve vet.** This document orders the program;
  each phase after Phase 1 gets its own design + adversarial vet before
  execution (todo.md §Conventions). Phase 1's executable plan is
  `docs/archive/superpowers/plans/2026-07-02-discovery-hardening-phase1.md`.

## Phase map

| Phase | Proposals | Deliverable | Why this order |
|---|---|---|---|
| 1 | P9 | Adjudication ledger (stable candidate IDs, seeded with the 8 reviewed verdicts) + CI calibration benchmark | Build the measuring instrument **before** changing the engine; verdicts stop evaporating |
| 2 | P1 + P6 | Axis-coordinate registry (scale/force/symmetry/information per quantity) + axis-compatibility scoring in `vetLinkCandidate`; `--source=both` default for connectivity analyses + definitional law-edges | The direct attack on the precision ceiling, measured against Phase 1's benchmark; connectivity becomes honest |
| 3 | P3 + P7 | `data/` pinned-dataset registry + `upt confront` + new confrontations (be-16 Bérut 2012, be-12 cold-atom, be-48 LISA-Pathfinder bound, be-38 SPARC, be-23 per-material α) + sensitivity-ranked "deciding measurement" output via `src/diff/` | Widens the only real credibility channel; scorecard Tier-1 names the targets |
| 4 | P2 + P5 | Annotate consequence propagation via `composeSymbolic` and canonical normal form. Exclude the bounded π search. | The constant filter does not discriminate. |
| 5 | P4 | Allow optional `logWidth` annotations. Keep the magnitude gate independent of them. | Widths on estimates are subjective priors. |
| 6 | P8 | Exclude coarse-graining metadata from discovery scoring. | A directed limit alone cannot discriminate candidates. |
| ∥ | P10 | Machine-readable catalog, candidates and adjudications extending `data/bridge-catalog.json`, research note and issue templates | Requires the adjudication ledger. Zenodo and physicist outreach are owner decisions. |

## Design decisions already grounded in source

- Candidate identity = order-normalized quantity-name pair (`a≟b`, sorted).
  Names are stable slugs in the composition graph; no content hash needed.
  Verdicts must survive funnel-internal changes, so the ID deliberately
  excludes score/verdict/dimension.
- Registry pattern follows `SOURCE_ALIAS_DISPOSITIONS`
  (`src/composition/compose.ts:119-149`) and `src/bridges/rejected.ts`:
  reviewable typed data with rationale + citation, not config.
- The 8 seed verdicts come from `proposed-equations-adjudication.md` (PE-1..5)
  and `orphan-connector-adjudication.md` (CI-1..3). **Name-drift risk:** doc
  names (e.g. `erasure-energy`) may differ from live graph names
  (`landauer-erasure-energy`); Phase 1 Task 0 verifies each pair against the
  live graph before seeding.
- `VettedCandidate` (`src/composition/discovery.ts:73-141`) is the integration
  point; CLI stays thin behind `ctx.api`.
- **The ledger adjudicates identifications, not derived equations** (vet r1):
  a `decoy` identification invalidates every equation derived from it; an
  `entailed` identification marks derived equations as consequences of known
  physics. A per-equation verdict layer is deliberately NOT built until a
  real case demands it (YAGNI) — Phase 4's consequence-propagation design
  revisits this.
- **Relationship to `src/bridges/rejected.ts`** (vet r1): rejected.ts
  adjudicates catalog *membership* ("is BE-x a bridge?"); the new
  `adjudication.ts` adjudicates discovery *candidates* ("is a≡b genuine?").
  Different objects, no overlap; each module's docstring cross-references the
  other.
- **Rename convention:** quantity renames / alias dispositions must update
  `ADJUDICATIONS` in the same commit; the calibration benchmark's
  seed-resolution test is the enforcement.

## Out of scope (whole program)

New physics claims; catalog mutations by machine; REPL/visual work beyond the
existing map; the Three.js repo (separate project decision).
