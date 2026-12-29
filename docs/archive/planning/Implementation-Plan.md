# Universal Physics Tensor Framework - Implementation Plan

## 1. Scope

This document describes the **implementation shape** of UPT during the formalization phase: directory layout, technology choices, test strategy, and quality gates. It is intentionally narrow. Production deployment, multi-environment configuration, security architecture, monitoring, and tech-stack alternatives are deferred to [`Future-Production-Hardening.md`](../../planning/Future-Production-Hardening.md).

Strategic context lives in [`Development-Plan.md`](./Development-Plan.md). Requirements live in [`System-Requirements.md`](./System-Requirements.md).

---

## 2. Technology Stack

Use strict TypeScript, ESM and Vitest. Derive the supported runtime, compiler and
package manager from [package metadata](../../../package.json) and the
[compiler settings](../../../tsconfig.json). Compare alternative technologies only
against a measured workload.

## 3. Directory Layout

- [Core](../../../src/core/) owns the tensor representation and shared physical types.
- [Bridge records](../../../data/bridge-catalog.json) supply the equations, context and
  literature. [Bridge code](../../../src/bridges/) exposes them to TypeScript consumers.
- [Dimensional analysis](../../../src/dimensional/) checks expressions independently of numerical agreement.
- [Tests](../../../tests/) exercise the public API and verify individual claims.

## 4. Test Strategy

### 4.1 Test Categories

| Scope | Acceptance check |
|---|---|
| Unit | Tensor operations preserve their declared index and dimension contracts. |
| Integration | Valid bridge metadata reaches the dimensional checker. A deliberate unit error fails. |
| Physics | Compare with a published result under matching physical assumptions, such as an interval in a two-dimensional conformal field theory. |
| Performance | State a workload and a baseline before interpreting a timing difference. |

### 4.2 Test Scripts

Use the [repository workflow](../../../WORKFLOWS.md) and [package scripts](../../../package.json)
for commands. Split long-running checks when execution measurements justify it.

### 4.3 Quality Gates

Type-check source and tests, build the package and exercise its public entry points.
Require each new invariant to reject a defective example. A passing build alone says
nothing about the physical validity of an equation.

## 5. Coding Conventions

- TypeScript strict mode is on (verify with `tsconfig.json`).
- Expose each public symbol through the root or a declared package subpath.
- New modules export their own types from a sibling `types.ts` file (matches `src/core/` pattern).
- Bridge equation files are named by `equation_id` slug: `ryu-takayanagi.ts`, not `bridge_14.ts` — the slug carries meaning, the number does not.
- Dimensional checks accompany every bridge implementation; a bridge without a passing dimensional test is incomplete.

---

## 6. Compatibility

Review changes to the metadata schema or public surface against existing records and
callers. Provide a migration path when a formerly accepted input changes meaning.
Use the [changelog](../../../CHANGELOG.md) for release history.

## 7. Documentation

Code documentation lives in three places:

1. **TSDoc comments** on public exports — required for anything in `src/index.ts`.
2. **Spec cross-references** — every implemented bridge has a comment linking to its Part-I/II section.
3. **Planning docs** — this file, `Development-Plan.md`, `System-Requirements.md`, `Future-Production-Hardening.md`. Updated when the shape of the work changes, not on every commit.

`README.md` is the user-facing entry point. It should track what works in `src/`, not what is planned.

---

## 8. What Is Explicitly Not Here

The following sections existed in the previous version of this document and have been moved to `Future-Production-Hardening.md`:

- Multi-environment configuration (`config/development.yml`, etc.)
- Cloud-native deployment (`Dockerfile.prod`, `docker-compose.yml`, Kubernetes manifests)
- On-premises installation script
- Authentication / authorization (JWT, RBAC, rate limiting)
- Monitoring / observability (Grafana, Prometheus, ELK)
- Tech-stack alternatives (Python, Go, Rust, Vue, Angular, Svelte, MongoDB, Neo4j, InfluxDB)
- Blue-green deployment, database migrations
- WASM compute core with Emscripten
- Interactive frontend and visualization
- Worker pool with seven specialized worker classes
- REST / GraphQL API server

If any of those become relevant, lift the section back from `Future-Production-Hardening.md` with concrete acceptance criteria.
