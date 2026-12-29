# Universal Physics Tensor Framework - Development Plan

## Executive Summary

Formalize each physical claim in terms of a typed catalog record, dimensional checks,
an executable calculation and independent evidence. Use the [catalog](../../../data/bridge-catalog.json)
for the equation and its adjudication. Read the original wording in the specification when
reproducing an audit. A warning attached to an earlier formula may not apply to a corrected one.

1. Record the meaning, regime and provenance of the equation.
2. Exercise the dimensional checker against both valid and deliberately broken variants.
3. Separate catalog membership from the strength of the evidence.
4. Use the Ryu–Takayanagi area law as an example of an end-to-end validation.

Production hardening, distributed workers, AI-driven discovery, and the visualization layer are explicitly out of scope for this phase. They are parked in [`Future-Production-Hardening.md`](../../planning/Future-Production-Hardening.md).

---

## Methodology

Follow the [repository workflow](../../../WORKFLOWS.md) for implementation and review.

**Bridge-equation-driven prioritization.** Each bridge equation in the catalog has a status label; planning prioritizes by status:

| Status | Treatment in this phase |
|--------|-------------------------|
| **Established** | Eligible for first-class implementation; serves as templates and validation oracles. |
| **Standard extension** | Implement after at least one Established bridge is end-to-end working. |
| **Speculative** | Catalog entry only; no implementation until justified. |
| **Highly speculative** | Audit for retention; some entries may be removed entirely. |

**Success metric for the phase:** at least one bridge equation flows from spec text → typed catalog entry → dimensional check → executable computation → unit test, all green.

---

## Phase A: Formalization

**Goal:** Promote the bridge equation catalog from prose specification to verified, typed, dimensionally-consistent code, taking one bridge end-to-end as a template.

### A.1 Bridge Equation Index Curation

For each bridge, starting with the original specification set BE-11 through BE-50, capture these fields.

- `equation_id` (e.g., `BE-14-ryu-takayanagi`)
- `category` (one of A-O from Parts I-II of the spec)
- `status` (Established / Standard extension / Speculative / Highly speculative)
- `dim_signature` — the dimensional signature of each side of the equation
- `known_issues_count` — number of open issues flagged in the spec or by the dimensional tool
- `dependencies` — other bridges or constants this equation references
- `validation_strategy` — known analytic limit, published numeric value, or "none yet"

Keep typed metadata independent of equation evaluation.

### A.2 Dimensional-Analysis Tool

Build `src/dimensional/` with:

- A `Dimension` algebra (mass, length, time, charge, temperature, amount, luminous intensity) with multiplication, division, and integer powers.
- A `check(lhs, rhs)` function that returns `{ ok: boolean, lhs_dim: Dimension, rhs_dim: Dimension }`.
- Unit tests covering at least historical dimensional audit cases (11, 13, 16, 17) plus three known-clean bridges as positive controls.

This tool is the single most valuable piece of infrastructure for the formalization phase. It turns spec audit from manual review into a typecheck-style pass.

### A.3 Per-Bridge Gap Audit and Remediation

Using the dimensional-analysis tool plus a manual read of Part-I:

- Run dimensional check on every catalogued bridge.
- For each failure, record the discrepancy in the bridge's `known_issues` field.
- For disputed entries such as the original BE-16, preserve the challenged formula, the
  counterargument and the owner's disposition. Evaluate a reformulation on its own terms.

Use the [remediation criteria](Bridge-Remediation-Plan.md) to classify failures.

### A.4 First End-to-End Bridge: Ryu-Takayanagi (Bridge Eq 14)

For a specified minimal surface, compute the entanglement entropy with the correct
unit convention. Test an interval in a two-dimensional conformal field theory against
a published analytic result. Record the boundary conditions and regulator, link the
source equation, and explain the limits of this check. An implementation of the
area formula alone cannot establish the holographic correspondence.

---

## Phase B and Beyond

Use the end-to-end example to evaluate which abstractions other bridges can share.
Separate the requirements for [scaling the library](../../planning/Future-Production-Hardening.md)
from those for [rendering its results](../../planning/Workbench-Stack-Proposal.md).

---

## Risks Specific to the Formalization Phase

| Risk | Mitigation |
|------|------------|
| Dimensional tool surfaces more bugs than expected | Acceptable; that is what the tool is for. Triage by category and status. |
| Disputed membership | Keep the dimensional result separate from adjudication. |
| RT bridge implementation reveals the catalog metadata schema is wrong | Iterate on the schema; A.1 and A.4 are deliberately co-evolving. |
| Speculative bridges accumulate "known issues" | Acceptable; speculative status already signals "use with care." |

---

## Alignment with the Spec

This plan implements parts of the requirements in `System-Requirements.md` (MVP set):

- **FR-T1-P0** (basic tensor framework) — prerequisite for typed indexing.
- **FR-T2-P0** (essential bridge equations, minimum 10) — addressed by Phase A.1 / A.4 starting with one bridge end-to-end, then scaling.
- **FR-P2-P0** (numerical stability, dimensional checks) — addressed by Phase A.2.

Higher-numbered requirements (FR-T4-P1 full bridge library, FR-P3-P1 GR / QFT, FR-PERF2-P1) come into scope after Phase A.4.

## Planning archive and implementation references

Use [ACTIVE.md](../../../ACTIVE.md) for assignments and dispositions. The release-labelled
plans in this directory preserve design alternatives, implementation examples and
review evidence. Their file names identify the source context. The following
references distinguish reusable requirements from superseded execution instructions.

| Archived planning material | Reference for reuse |
|---|---|
| Early tensor and metric plans, including the [generated audit](v0.3.0-audit/findings.md) | Use the [tensor implementation](../../../src/core/tensor.ts) and [dimensional tests](../../../tests/dimensional/) to recheck a reported defect. The generated checklist preserves the auditor's original recommendations. |
| Numerical engine, connection and curvature plans | Check the [numerical modules](../../../src/numerical/) and [their tests](../../../tests/numerical/). The two-backend sketches describe a design alternative superseded by MathTS integration. |
| Intelligent index, storage and regime proposals | [Core tests](../../../tests/core/) exercise labelled tensors, cell insertion, axis order and registration. An axis permutation must survive a [merge and split](../../../tests/core/labeled-tensor-merge-split.test.ts). |
| Canonical registry, linkage and discovery plans | [Canonical](../../../src/canonical/) and [composition](../../../src/composition/) modules implement the separation between equation definitions, identification proposals and proof obligations. Use the [reviewed pilot](../../planning/Unproven-Bridges-Lean-Feasibility.md) to check that boundary. |
| Atlas sprint briefs | Use the [atlas tests](../../../tests/atlas/) to replay controls. The [owner decision](../../../ACTIVE.md) of 2026-10-01 removed the study gates. A harness is independent of a completed study. |
| [Map and discovery review](../../planning/2026-10-15-map-maker-discoverer-proposals.md) | See [graph structure](../../../src/composition/graph-structure.ts), [power-law fitting](../../../src/composition/probe/power-law.ts), [numeric witnesses](../../../src/atlas/witness-numeric.ts) and the [link prediction study](../../research/atlas-link-prediction.md). Keep exploratory analyses separate from the original comparison. |
| [Substitution checks](../../planning/discovery-substitution-checks.md) and [width validation](../../planning/bohr-width-validation.md) | The [paired comparison](../../research/bohr-width-validation/README.md) documents a transmission calculation and its limits. It cannot supply a measured kinetic rate. |
| [Rendering and workbench design](../../planning/Workbench-Stack-Proposal.md) | The [notation adapter](../../../src/visualization/notation.ts) and [scene adapter](../../../workbench/fourjs.ts) illustrate the presentation boundary. Their existence confers no approval for a CLI rewrite or a conversational service. |
