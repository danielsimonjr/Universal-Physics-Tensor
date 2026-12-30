# Documentation

Choose a starting point by the question you want to answer.

| Question | Where to look |
|---|---|
| How do I evaluate or inspect an equation? | [Getting started](user/getting-started.md) and the [CLI reference](CLI.md) |
| What physical claim does a bridge make? | [Catalog guide](user/catalog.md), [specification](specification/README.md) and [research notes](research/README.md) |
| What does a proof actually cover? | [Verification pilot](planning/Unproven-Bridges-Lean-Feasibility.md), [Lean manifest](../formal/lean/manifest.json) and [audit procedure](../WORKFLOWS.md#checking-the-verification-pilot) |
| How does the implementation work? | [Architecture](architecture/OVERVIEW.md), [designs](design/) and [decisions](decisions/) |
| Where can I check the original observations? | [Audits](archive/audit/README.md), [persona reports](persona-sessions/README.md) and [archived reviews](archive/architecture/README.md) |
| How do I check an edit to this guide? | [Documentation checks](#checking-a-documentation-change) |
| How do I build the website and API reference? | [Website](#website) |

The [changelog](../CHANGELOG.md) records releases. See [Notes](../NOTES.md) for project status and measurements. [Active work](../ACTIVE.md) tracks authorized tasks. A date or package identifier in a research report identifies the source, dataset or environment behind that result.

## Website

The [website](https://danielsimonjr.com/Universal-Physics-Tensor/) introduces the project and gives a command-line example.
The [API reference](https://danielsimonjr.com/Universal-Physics-Tensor/api/) lists root exports, atlas members, the numerical engine and notation helpers.
Each entry links to the TypeScript source.

From the repository root, run the following commands with the Bun version in `package.json`.

```sh
bun install --frozen-lockfile
bun run docs:site
bunx vitest run tests/tools/site.test.ts
```

Serve `site/` with a local HTTP server to preview the home page and `api/`.
The [generator](../scripts/generate-site.mjs) reads the README and uses the source resolver for the [API guide](user/api.md).
The [Site workflow](../.github/workflows/site.yml) runs on pushes to `master` and manual requests on that branch.
Select GitHub Actions as the Pages source after merge.
The build has read access. A separate job accepts only the two generated pages.
The deployment job publishes the Pages artifact. The final job checks both live pages against the build.

## Formal specification (`specification/`)

The [reader’s map](specification/README.md) distinguishes formal statements, hypotheses and [speculative application essays](essays/README.md).

- **[Part I](specification/Part-I.md)** — foundation, and the cross-domain bridges in categories A–E.
- **[Part II](specification/Part-II.md)** — the remaining cross-domain bridge write-ups.
- **[Part III](specification/Part-III.md)** — algorithms and information-theoretic definitions. The numbered pseudocode remains a specification.
- **[Part IV](specification/Part-IV.md)** — validation pathways.
- **[Part V](specification/Part-V.md)** — advanced mathematics. Read its status note first.
- **[Part VI](specification/Part-VI.md)** — implementation framing and the Status-Promotion Protocol.
- **[Parts VII–XI](specification/README.md)** — tensor algebra, the metric layer, composition, curvature and field equations, and proposed equations (Part XI is non-normative).

The [catalog](../data/bridge-catalog.json) includes both standard and cross-domain bridges. Only cross-domain bridges have individual write-ups in Parts I–II.

## Atlas and formal references

The [roadmap](../ROADMAP.md) describes the atlas design. For an individual bridge, read its dictionary, conventions, assumptions and validity domain alongside the [Lean declaration](../lean/) named in the manifest. Use `upt atlas --verification` to follow proof dependencies and identify unresolved physical assumptions.

## Research (`research/`)

The [research guide](research/README.md) links to evidence, source checks and negative results. Reproduce a measurement with the inputs specified in its report.

## Architecture (`architecture/`)

Start with the [overview](architecture/OVERVIEW.md) for the catalog and atlas.
The [architecture directory](architecture/) includes the component, data flow and API guides.
See [architecture reports](architecture/OVERVIEW.md#architecture-reports) to compare the library graph with the [repository analysis](architecture/repo-tools/).

## User guides (`user/`)

For users of the CLI and the npm package:

- **[Getting started](user/getting-started.md)** — install, the first five commands, and running the CLI from a clone.
- **[Equation and Constant Catalog Guide](user/catalog.md)** — the bridge records, canonical equations and atlas bridges, and how physical constants are named, sourced and used in formulas.
- **[API reference](user/api.md)** — every public export of the package (runtime, types, the `atlas` namespace and the `MathTSEngine` subpath), generated from the source TSDoc.
- **[Tutorials](user/tutorials/evaluate-a-bridge.md)** — [evaluate a bridge](user/tutorials/evaluate-a-bridge.md), [units](user/tutorials/units.md) and [search and explain](user/tutorials/search-and-explain.md): walkthroughs whose code fences and stated outputs the test suite executes.

## Planning and archived work

Use [planning notes](planning/) for design constraints and [the archive](archive/README.md) for completed implementation plans, earlier proposals and audit evidence. The proposals dated 2026-05-04 in the [development plan](archive/planning/Development-Plan.md), [implementation plan](archive/planning/Implementation-Plan.md) and [system requirements](archive/planning/System-Requirements.md) describe the original formalization proposal. Use the [workflows](../WORKFLOWS.md) for repository procedures.

The [integration design](archive/planning/v6.0.0-Design.md) records the decisions behind the 6.0.0 API changes.
See the [tools guide](../tools/README.md) for the checks and research scripts.

## Checking a documentation change

When every changed file is under `docs/`, CI runs the [documentation fast track](../.github/workflows/docs-only.yml).
For a broken link, look for the file, line number and target in the focused test output.
For a stale generated page, follow the regeneration command in `docs-fresh` and commit the result.
The [workflow guide](../WORKFLOWS.md#checking-documentation-changes) explains how mixed changes, file moves and manual runs are handled.

Keep publication dates and dataset identifiers with their citations. Move completed plans
to [the archive](archive/README.md), update links to the moved files and point readers to
the [evidence behind the decision](archive/README.md#following-a-research-decision).

## Important note

I (Daniel Simon Jr.) am **not a physicist by trade**. This is an engineering implementation of a theoretical framework. The formal specification documents are shared to:

- Provide complete context for the software implementation
- Enable physicists to review and validate the theoretical foundations
- Invite collaboration from domain experts
- Demonstrate rigorous systems thinking applied to theoretical physics

## Collaboration

If you're a physicist interested in reviewing, validating, or extending this framework, please see the main [README](../README.md) for contribution guidelines.
