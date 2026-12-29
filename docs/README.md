# Documentation

Index of this repository's documents. A count that moves is recorded in `NOTES.md`. This page names the document.

## Formal specification (`specification/`)

Eleven parts. The reader's map, including which claims are speculative, is [`specification/README.md`](specification/README.md).

- **[Part I](specification/Part-I.md)** — foundation, and the cross-domain bridges in categories A–E.
- **[Part II](specification/Part-II.md)** — the remaining cross-domain bridge write-ups.
- **[Part III](specification/Part-III.md)** — algorithms and information-theoretic definitions. The numbered pseudocode remains a specification.
- **[Part IV](specification/Part-IV.md)** — validation pathways.
- **[Part V](specification/Part-V.md)** — advanced mathematics. Read its status note first.
- **[Part VI](specification/Part-VI.md)** — implementation framing and the Status-Promotion Protocol.
- **[Parts VII–XI](specification/README.md)** — tensor algebra, the metric layer, composition, curvature and field equations, and proposed equations (Part XI is non-normative).

The catalog is `data/bridge-catalog.json`. The specification writes up the cross-domain bridges. A standard bridge is a catalog record and has no heading in Parts I–II. The count is in `NOTES.md`.

## Atlas, roadmap, and formal references

- **[ROADMAP.md](../ROADMAP.md)** — atlas phases.
- **[ACTIVE.md](../ACTIVE.md)** — the authorization ledger. The last promoted sprint heading is Sprint 6.
- **[docs/design/](design/)** — designs written after the roadmap's DONE mark (Lean milestones, tiers, frontier, BE-53, bridge reduction).
- **Reviewed `formalRef`s.** Each is `system: 'lean4-physjs'`, naming a theorem in this repository's [`lean/`](../lean/), which CI builds and axiom-audits. The record of each statement is [`formal/lean/manifest.json`](../formal/lean/manifest.json). The count is [`NOTES.md`](../NOTES.md).

## Research (`research/`)

Physicist-facing notes: [`research/README.md`](research/README.md). Dated notes keep the counts they were written with. The live confrontation registry has 19 entries.

## Architecture (`architecture/`)

[`architecture/OVERVIEW.md`](architecture/OVERVIEW.md) is the project overview, including the atlas layer. Module design, components, data flow, and the API are the siblings named at the bottom of that file.

## User guides (`user/`)

For users of the CLI and the npm package:

- **[Getting started](user/getting-started.md)** — install, the first five commands, and running the CLI from a clone.
- **[Equation and Constant Catalog Guide](user/catalog.md)** — the bridge records, canonical equations and atlas bridges, and how physical constants are named, sourced and used in formulas.
- **[API reference](user/api.md)** — every public export of the package (runtime, types, the `atlas` namespace and the `MathTSEngine` subpath), generated from the source TSDoc.
- **[Tutorials](user/tutorials/evaluate-a-bridge.md)** — [evaluate a bridge](user/tutorials/evaluate-a-bridge.md), [units](user/tutorials/units.md) and [search and explain](user/tutorials/search-and-explain.md): walkthroughs whose code fences and stated outputs the test suite executes.

## Planning (`planning/`)

Design notes and open proposals. Three plans from 2026-05-04 are **superseded**. They describe a v0.1.0 formalization phase (TypeScript 5.x, ESLint, npm, a catalog of about 40 bridges):

- **[Development Plan](archive/planning/Development-Plan.md)** — superseded.
- **[Implementation Plan](archive/planning/Implementation-Plan.md)** — superseded.
- **[System Requirements](archive/planning/System-Requirements.md)** — superseded.

Later planning lives in [`ROADMAP.md`](../ROADMAP.md), [`ACTIVE.md`](../ACTIVE.md) (the live ledger and authorization gate), and [`planning/Future-Production-Hardening.md`](planning/Future-Production-Hardening.md); `todo.md` is the historical ledger. The other files under `planning/` are design and review records. Their unchecked boxes preserve those documents.

## Archive (`archive/`)

Completed and superseded plans, with a dated archive note at the top of each file. Filenames are kept, so `git log --follow` and the path strings in ledgers (`NOTES.md`, `ACTIVE.md`, `todo.md`, src comments) still resolve.

- **[`archive/planning/`](archive/planning/)** — per-release design, implementation-plan and review records (`v0.1.0` … `v6.0.0`), the superseded 2026-05-04 formalization plans, and the audit artifacts of `v0.3.0-audit/`. Per-release proposal designs of the `v0.7` series (`v0.7-Proposal-*.md`) remain under `planning/` while their dispositions stay recorded in `ROADMAP.md` and `NOTES.md`.
- **[`archive/plans/`](archive/plans/)** — the completed root plan ledger (`LEAN_PROOFS_MIGRATION_PLAN.md`, `MATHTS_UNITS_AND_CASES_PLAN.md`, `ONNX_EMBEDDING_PLAN.md`).
- **[`archive/superpowers/plans/`](archive/superpowers/plans/)** — the executed sprint plans (CLI overhaul, discovery hardening, MathTS integration, the 2026-11-21 optimization sprints).

## Purpose

This documentation serves two purposes:

1. **Theoretical foundation** — the specification, for review by physicists.
2. **Engineering context** — the plans and the code that implement it.

## Important note

I (Daniel Simon Jr.) am **not a physicist by trade**. This is an engineering implementation of a theoretical framework. The formal specification documents are shared to:

- Provide complete context for the software implementation
- Enable physicists to review and validate the theoretical foundations
- Invite collaboration from domain experts
- Demonstrate rigorous systems thinking applied to theoretical physics

## Collaboration

If you're a physicist interested in reviewing, validating, or extending this framework, please see the main [README](../README.md) for contribution guidelines.
