# Active engineering backlog

This file is the authorization gate and the live task list. A plan under `docs/planning/` is a record of what was designed. `tools/plan-doc-audit` walks this file only. The package version lives in `package.json`. Publishing to npm is the owner's job.

Sprints 0 through 6 are closed. There is no open sprint heading.

Code review is a standing gate. ~~The owner's rule (2026-10-06): Tom deep-reviews every agent PR, the full diff and every file name, before any merge, tag or publish, and an agent never merges its own PR.~~ Retracted: the owner rerouted the review gate on 2026-10-15 (no wait for Tom), on 2026-11-03 (review gates go to the advisor) and on 2026-11-07 (merge after each phase). A PR gets an independent review, by the relay reviewer or the advisor, before it merges. The session lead merges. A spawned or Cursor agent does not merge its own PR. ~~The owner removed every human-reviewer gate on 2026-10-01.~~ Retracted: on 2026-10-01 the owner dropped the study gates as blockers of the sprints: independent physicist review of the research claims, per-bridge curation-cost measurement, the kappa raters, the independent and frozen item authors, and the rule that no agent may author a frozen item. That decision did not remove review of changes. The Sprint 5 benchmark study and the Sprint 6 study (S6.1/S6.2, scoring the frozen set) were dropped by the owner on 2026-10-01. The harness code is unchanged.

`Scientific-Bridge-Discovery-v1.md` is not authorized by being named here. A phase of it is authorized only when it is an open task below.

See the [completed engineering tasks](docs/archive/engineering.md) and the
[earlier task ledger](docs/archive/todo.md) for past work.

## Open tasks, easiest first

No unassigned implementation tasks.

- [x] Resolve the [collision model](https://github.com/danielsimonjr/Universal-Physics-Tensor/issues/928), [connection variation](https://github.com/danielsimonjr/Universal-Physics-Tensor/issues/929), [thermal voltage](https://github.com/danielsimonjr/Universal-Physics-Tensor/issues/930), [open-circuit transport](https://github.com/danielsimonjr/Universal-Physics-Tensor/issues/931) and [photon count](https://github.com/danielsimonjr/Universal-Physics-Tensor/issues/932) questions with scoped proofs, controls and independent review.

- [x] Refactor graph analysis to use MemoryJS and retain the catalog and CLI contracts.

- [x] Preserve the reviewed citation checker when refreshing the reports.
- [x] Complete the architecture reports and document both generation scopes.
- [x] Build a project website with a searchable public API reference and a support link.

## Tracked follow-ups

The linked issues record the questions, evidence and limitations. A completed review can leave the underlying physical claim unresolved.

- [#909 · Verify the Bérut measurement for BE-16](https://github.com/danielsimonjr/Universal-Physics-Tensor/issues/909)
- [#910 · Verify per-material Planckian data for BE-23](https://github.com/danielsimonjr/Universal-Physics-Tensor/issues/910)
- [#911 · Assess an independent SPARC comparison for BE-38](https://github.com/danielsimonjr/Universal-Physics-Tensor/issues/911)
- [#912 · Test the BE-26 width substitution with matched data](https://github.com/danielsimonjr/Universal-Physics-Tensor/issues/912)
- [#913 · Expose opt-in symbolic CLI rendering](https://github.com/danielsimonjr/Universal-Physics-Tensor/issues/913)
- [#914 · Review contested membership and source judgments](https://github.com/danielsimonjr/Universal-Physics-Tensor/issues/914)
- [#915 · Separate parent physics from the four component proofs](https://github.com/danielsimonjr/Universal-Physics-Tensor/issues/915)
- [#916 · Assess the four pending established Lean derivations](https://github.com/danielsimonjr/Universal-Physics-Tensor/issues/916)
- [#917 · Reassess formula authoring and workbook proposals](https://github.com/danielsimonjr/Universal-Physics-Tensor/issues/917)
- [#918 · Resolve missing Blueprint sources for the poster and pilot](https://github.com/danielsimonjr/Universal-Physics-Tensor/issues/918)
- [#919 · Compare predictions in overlapping regimes](https://github.com/danielsimonjr/Universal-Physics-Tensor/issues/919)
- [#920 · Keep the Part VIII coverage check independent of its example](https://github.com/danielsimonjr/Universal-Physics-Tensor/issues/920)

## Owner decisions

These are not authorized engineering until the owner rules. Publishing to npm is the owner's job.

- [x] Owner decision (delegated to the session, 2026-10-09): tier numbering stays as the documents number it, and no Tier 9 is assigned retroactively; the gap is the record that no tier was given that number. Owner decision: tier numbering, including that no Tier 9 is on record. ~~Whether 0.48.0, 0.49.0, and 0.50.0 ship as separate releases or as one release of the current unreleased tree.~~ Retracted: moot; the code for tiers 8, 10, and 11 is in published releases, 8.0.0 included.
- [x] Owner decision (delegated, 2026-10-09): composition phases B through D are met on Part IX's own stated criteria, and the ruling with its grounds is in `NOTES.md`; ROADMAP.md and Part IX point there. The criterion-2 and criterion-3 study results stay NOT MET, a separate fact. Owner decision: which reading of composition phases B through D is true. ROADMAP.md says they are open. The specification index says they were met on 2026-06-11. Part IX says Phase B will ship, and it also marks a Phase B reproduction criterion met on that date.
- [x] Owner decision (delegated, 2026-10-09): no promotion. A second Lean statement stays a nested manifest object and is not a second reference; the design note's rule stands and no array form is added. Owner decision: multi-statement formal-reference promotion.
- [x] Owner decision: property-level references. The owner, 2026-10-01: a property may be a catalog formal reference, and a cross-check may be one too. The kind tells a reader either from a reduction, a limit, or a derivation-step; since #500 it is the PhysJS manifest entry's `kind` field, not the covers word. Neither kind lights formally-proved. A cross-check of two ids stays one entry; the covers line names the partner, and the partner does not get a second reference. That is the ruling scoping section 4.2 already asks for.
- [x] Owner decision (delegated, 2026-10-09): every feasible row of the triage is authorized as PhysJS work; this repository changes nothing until a theorem lands there, and then the `lean4-physjs` procedure in WORKFLOWS.md applies. It does not move milestone 3. Owner decision: whether any row of the unproven-bridge Lean feasibility triage is authorized. The triage is docs/planning/Unproven-Bridges-Lean-Feasibility.md.
- [x] Owner decision (delegated, 2026-10-09): no new built-in regimes; the registry mechanism is the deliverable, and a regime is added when a record needs it, with its inequality (a vacuous registration is not a regime; `uncoveredRegions` counts only a checked inequality). Owner decision, not a code task: which new physics-regime built-ins to add.
- [x] Owner only, and not completable from a session: a Zenodo DOI for the composition research note needs the owner's Zenodo account; the session has no credential for it (2026-10-09). Do not send it out for physicist review. That send was a human-reviewer gate and is removed.
  Done, as not planned: the owner closed this row without a deposit (`NOTES.md`, 2026-11-16).

Not a task: the Einstein-Cartan Newtonian limit and the Higgs-to-vacuum-energy residue. The repository has no derivation for either. Implementing either would fabricate physics. They are not gates.

- [x] Restore #561 mergeability with master after the be-* landings.
  `CHANGELOG.md` `[Unreleased]` on this branch replaced `### Documented` with the A1 Added bullet, so it conflicts with master's `### Fixed` be-163/148/Biot/be-158 entries. Take master's Unreleased text and put the A1 bullet in `### Added`.
  Done: Unreleased now carries master's Fixed entries and the A1 Added bullet. This file matches master plus this row at the end, so the 3-way merge with `origin/master` is clean.
