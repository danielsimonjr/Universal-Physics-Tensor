# Workbench stack proposal

The design separates reproducible physics calculations from presentation and conversational tools.

## The proposal

Use six libraries together with UPT:

| Library | What it is |
|---|---|
| MathTS | Typed mathematics packages: core, matrix, tensor, functions, expression, autograd. |
| SciengJS | A local rendering engine for science and engineering diagrams, equations and plots. |
| fourJS | One scene graph for 2D, 2.5D and 3D graphics, animation, motion and physics. |
| MemoryJS | A knowledge graph library: entities, relations, observations, search. |
| OpenUI | A generative UI framework. A model writes a compact language (OpenUI Lang). A React runtime renders that output as components while it streams. |
| Stricli | A type-safe command line framework with no dependencies. |

The proposal as first stated is to rebuild UPT on these libraries.

## Recommendation

Do not rebuild UPT. Keep the UPT kernel as it is, and add the libraries around it as a separate
product layer, the workbench.

The workbench is a conversational physics tool. A person asks a question. UPT computes the answer. The
workbench shows the answer as an interactive view, not as terminal text.

## Why a rebuild is the wrong step

- The value of UPT is that its results are reproducible. Frozen records, pinned inputs, golden values
  and the Lean formalization carry that property. A rewrite of the numeric kernel breaks this chain of
  evidence in one step.
- The goldens are sensitive to one unit in the last place. A change of JavaScript engine version is
  enough to move them. A rewrite moves many more values than that.
- The kernel is large and has many tests. A rebuild pays that cost again and adds no new capability.
- MathTS and fourJS change quickly. A rebuild on top of them depends on two foundations that move.

## The role of each library

| Library | Role | Fit | Note |
|---|---|---|---|
| MathTS | Numeric and symbolic base of the kernel | Kernel | Resolve numeric dependencies through the [package manifest](../../package.json) and lockfile. |
| Stricli | Typed command layer | Strong | Replaces the hand-written argument parser in `src/cli/`. |
| SciengJS | Exact, static output | Strong | Equations, diagrams and plots for the atlas and the bridges. |
| fourJS | Interactive scenes | Good, in the workbench only | Fields, trajectories and geometry. It does not belong in the kernel. |
| OpenUI | The conversational surface | Good, in the workbench only | The model selects components and arranges them. It does not compute. |
| MemoryJS | Graph analysis and optional workbench memory | Derive a fresh graph from UPT records | In-memory traversal and ranking use the records supplied to a query. A workbench may separately keep exploration history. |

## Design rules

1. **One source of numbers.** Each number on the screen comes from a UPT call. The model selects the
   view and the layout. The model never computes a physical quantity and never edits one.
2. **The kernel is frozen for this work.** `core`, `numerical`, `canonical` and `dimensional` do not
   change. Their goldens are the contract. Each step reproduces the goldens exactly.
3. **One command registry, two faces.** A command is defined one time, with its types. The command
   line reads that definition. The tools that the model can call read the same definition. A command
   that is not in the registry cannot be called.
4. **The workbench is a separate package.** React, the model client, OpenUI and fourJS are
   dependencies of the workbench package only. Keep graphical dependencies out of numerical entry points.
5. **UPT data stays in versioned files.** The files in `data/` are the source of truth. A MemoryJS
   graph over the catalog is a derived index. A command builds the index again from the files.
6. **Versions are pinned.** OpenUI, fourJS and MathTS change quickly. Each one has an exact version.
7. **Use the published packages.** Use a fork only when a correction is necessary and the original
   project does not have it.

## Steps

Each capability has an independent acceptance test.

| Step | Work | Exit test |
|---|---|---|
| 1 | Move the command line to Stricli behind `src/cli-api.ts`. | For each command, the output and the exit code equal those of the reference command line. |
| 2 | Add SciengJS rendering as a new output path of the commands. | A rendered equation or diagram is equal for equal input. |
| 3 | Make the workbench package: a component library of UPT views, with fourJS scenes where a view moves. | Each view shows only values that a UPT call returned. |
| 4 | Add the OpenUI surface. The registry of step 1 gives the tools of the model. | A recorded session, played again, calls the same commands with the same arguments. |
| 5 | Add MemoryJS as the memory of the workbench and as an optional index of the catalog. | The index is deleted and built again with no loss. |

## Risks

| Risk | Control |
|---|---|
| A model in the loop is not reproducible. | Design rule 1. The record of a session stores the commands and their results, not the text of the model. |
| A test or a frozen record pins the exact output of the reference command line. | Step 1 compares the old and the new output for each command before the change of the parser. |
| The workbench adds React and a model client. | Design rule 4. |
| OpenUI, fourJS and MathTS change quickly. | Design rule 6. An upgrade is its own change, with the goldens as the test. |
| The workbench needs a model at run time. | See the open questions. |

## Open questions

1. Can OpenUI use a local model through an OpenAI-compatible endpoint? The answer decides if the
   workbench can operate with no network connection. Verify offline behavior with networking disabled.
2. What does the workbench do that the command line cannot do? Possible answers are an interface, a
   teaching tool, or a demonstration of the libraries. The answer sets the order of steps 3 to 5.
3. Which views does a first version need? A small first set is: a tensor component table, a bridge
   card, a dimensional check, a plot, and one scene.
4. Which workbench changes require coordinated releases with the kernel?

## Licenses

Verify the license and redistribution obligations of each selected package against the artifact being distributed.
