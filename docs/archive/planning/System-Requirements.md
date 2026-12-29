# Universal Physics Tensor Framework - System Requirements Specification

## Document Overview

These requirements describe formalizing bridge equations in a TypeScript library.

- **MVP Requirements** — what UPT must / should do as a single-user formalization tool. These drive the work in `Development-Plan.md` Phase A.
- **Future Requirements** — what UPT might do if it later grows into a multi-user research platform. These are aspirational; corresponding architecture work is parked in `Future-Production-Hardening.md`.

**Priority labels (within MVP):**
- **MUST (P0)** — failure blocks formalization phase progress.
- **SHOULD (P1)** — significant value, can be deferred without blocking.
- **MAY (P2)** — nice-to-have inside the formalization phase.

**Priority label (Future):**
- **FUTURE (P3)** — long-term aspiration; honesty caveats apply.

**Bridge equation status labels** from the spec (`docs/specification/Part-I.md`) are used throughout: Established / Standard extension / Speculative / Highly speculative.

---

## 1. Strategic Objectives

### 1.1 Primary Goal (MVP, P0)

**Mathematical formalization.** Promote the bridge equation catalog (`Part-I.md`–`Part-VI.md`) from prose into typed, dimensionally-checked, executable code. The framework is **organizational**: it catalogs and relates physics equations drawn from the literature; it does not itself derive new physics.

### 1.2 Secondary Goals (MVP, P1)

- **Dimensional auditing.** Preserve the Part-I audit cases (BE-11, BE-13, BE-16 and BE-17) as checks on the original formulas.
- **Status-driven prioritization.** Use per-equation status labels to drive what gets implemented first.

### 1.3 Future Aspirations (P3)

- **Autonomous discovery** of physics equations.
- **Universal unification** mapping all known physics through a unified tensor framework. Note: genuine unification is an unsolved scientific problem; this aspiration depends on theoretical advances well beyond the current state of the art. The framework provides a structure for organizing known relationships, not a mechanism for deriving new unification.
- **Real-time experimentation** with laboratory equipment integration.
- **Multi-user research platform** with collaboration, persistence, and access control.

These items propagate the same honesty caveat: they are direction, not commitment. Architecture sketches for them are in `Future-Production-Hardening.md`.

---

## 2. MVP Functional Requirements

### 2.1 Tensor Core

* **FR-T1-P0: Basic tensor framework** — UPT MUST implement a rank-3+ `UniversalTensor` supporting addition, multiplication, contraction, and dimensional consistency validation, with memory-efficient storage for tensors up to 10^6 elements.
  *The implementation is `src/core/tensor.ts`.*

* **FR-T2-P0: Essential bridge equations** — UPT MUST provide a minimum of 10 bridge equations as typed catalog entries, drawn from the spec's Established or Standard-extension tier. Implementation status need not be complete; metadata + dimensional check are sufficient for the catalog entry to count.

* **FR-T3-P1: Rank-6 expansion** — UPT SHOULD generalize the tensor to rank-6 with full mathematical rigor once at least one bridge equation requires it.

* **FR-T4-P1: Complete bridge library** — UPT SHOULD provide all 40 catalogued bridge equations (numbered 11-50; equations 1-10 are the implicit diagonal laws) across 15 categories (A-E in Part-I; F-O in Part-II), each with metadata and dimensional check, and at least 10 with full implementations.

* **FR-T5-P3: Adaptive discovery** — Aspirational. See `Future-Production-Hardening.md` § "Discovery Workbench" and the honesty caveat under §1.3.

### 2.2 Physics Engine

* **FR-P1-P0: Basic multi-physics support** — UPT MUST support quantum mechanical evolution (wave function), classical mechanics (Newtonian dynamics), and basic electromagnetic field calculations as the underlying domains the bridge equations connect. These currently exist as type-level constraints on tensor indices, not as full simulators.

* **FR-P2-P0: Numerical and dimensional stability** — UPT MUST provide:
  - Dimensional consistency checks on all bridge equation evaluations (this is the formalization-phase priority).
  - Conservation law monitoring (energy, momentum) for any bridge equation that claims to preserve them.
  - Convergence validation for any iterative method introduced.

* **FR-P3-P1: Extended physics domains** — UPT SHOULD support general relativistic calculations and quantum field theory once the corresponding bridge categories (D, K, L) have working representatives.

* **FR-P4-P1: Advanced numerical methods** — Adaptive time stepping and spectral methods become relevant only when a bridge implementation needs them. Deferred until then.

* **FR-P5-P3: Real-time monitoring dashboards** — Future, see `Future-Production-Hardening.md`.

### 2.3 Performance

* **FR-PERF1-P0: Basic performance** — Tensor operations should complete in < 1 second for 10^5 elements, bridge-equation evaluation in < 500 ms for standard parameters, memory usage < 4 GB for typical workloads. These are loose targets, not contracts.

* **FR-PERF2-P1: Optimized performance** — Tensor operations < 100 ms for 10^6 elements becomes a goal once a bridge implementation actually needs that scale. No optimization without a profiled bottleneck.

* **FR-PERF3-P3: HPC** — Distributed computing, GPU acceleration, real-time experimental streams. Future.

### 2.4 User Interface

The TypeScript API and its tests must support formalization independently of a user
interface. The [workbench proposal](../../planning/Workbench-Stack-Proposal.md) describes how interactive
views can reuse the same computations.

## 3. MVP Non-Functional Requirements

### 3.1 Reliability

* **NFR-REL1-P0:** All publicly exported functions MUST be covered by Vitest tests.
* **NFR-REL2-P0:** Computational results MUST be deterministic for fixed inputs (no hidden randomness).

### 3.2 Maintainability

* **NFR-MAINT1-P0:** TypeScript strict mode MUST remain on.
* **NFR-MAINT2-P0:** Every bridge equation implementation MUST cite its spec section (Part-I/II).
* **NFR-MAINT3-P1:** Every bridge equation entry SHOULD record a `validation_strategy` field (analytic limit, published numeric value, or "none yet").

### 3.3 Items Explicitly Out of Scope at MVP

The following NFRs from earlier drafts have moved to `Future-Production-Hardening.md`:

- Concurrent-user scalability.
- Horizontal scaling.
- 99% uptime SLA (no service to keep up).
- Dataset size limits beyond a single dev machine.
- Authentication, authorization, RBAC.
- API rate limiting.
- Audit trails (no compliance regime).
- Backup / recovery (Git is sufficient for source; no persistent runtime state exists).

---

## 4. Implementation Notes

### 4.1 Stack

TypeScript / Node.js / Vitest. Single concrete stack. See `Implementation-Plan.md` §2 for details. Alternative stacks are noise at this scale and are listed in `Future-Production-Hardening.md`.

### 4.2 Evolution Strategy

Build from tensor indexing to typed metadata and dimensional checks. Validate one
bridge end to end before generalizing. Use the coverage requirements in §2 to evaluate
the wider catalog. Release timing and publication are separate decisions.

---

## 5. Validation

### 5.1 Technical Validation

- Unit-test coverage on every bridge implementation (no hard percentage gate at this stage).
- Dimensional check passes for every bridge entry, or the entry is flagged with `known_issues`.
- Type-check passes (`npm run build`).
- All Vitest cases pass (`npx vitest run`).

### 5.2 Physics Validation

- Each bridge with `Established` status SHOULD be cross-checked against at least one published analytic limit or numeric value (recorded in `validation_strategy`).
- `Speculative` and `Highly speculative` bridges remain catalog entries; they are not subjected to physics validation pending peer review or removal.

### 5.3 What Is Not Validated Here

- Performance benchmarks against arbitrary loads — out of scope until there is a profile.
- Cross-browser compatibility for optional views.
- Multi-user behavior for a hosted service.

---

## 6. Risk Management (MVP-Phase)

| Risk | Probability | Impact | Mitigation |
|------|------------|--------|------------|
| Dimensional tool reveals many flagged equations | High | Medium | That is the tool's job; triage by status label. |
| A reformulation changes the claim (e.g. BE-16) | Case dependent | Medium | Retain the original objection and review the revised assumptions independently. |
| Speculative bridges accumulate issues | High | Low | Status label already signals exploratory nature. |
| Physics validation against published values is harder than expected | Medium | High | Start with one bridge (Ryu-Takayanagi, BE-14, Established and dimensionally clean) before scaling. |
| Catalog metadata schema needs revision after first implementation | High | Low | Co-evolve schema with first implementation; review compatibility explicitly. |

Risks tied to scaling, security, multi-user operation, and cloud deployment are in `Future-Production-Hardening.md`.

---

## 7. Conclusion

This document scopes UPT requirements to the formalization phase: a single-developer TypeScript library promoting a prose bridge equation catalog into typed, dimensionally-validated code. Requirements are graded P0/P1/P2 within MVP; aspirational P3 items (autonomous discovery, universal unification, real-time experimentation, multi-user platform) are preserved with their honesty caveats.

Production hardening, multi-environment configuration, security, monitoring, distributed compute, REST/GraphQL APIs, and the visualization layer are explicitly out of scope here and live in `Future-Production-Hardening.md`.

The success of the formalization phase is measured by one concrete deliverable: at least one bridge equation flowing from spec text → typed metadata → dimensional check → executable implementation → passing unit test.
