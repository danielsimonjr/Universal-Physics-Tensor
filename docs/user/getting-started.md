# Getting started with UPT

UPT (Universal Physics Tensor) is a TypeScript library and a command-line tool
(`upt`) for exploring how physical models connect. Its core is a catalog of
**bridge equations** — dimensionally checked relations between models from
different regimes — plus a registry of textbook **canonical equations** they are
validated against, and an **atlas** that records, for selected pairs of models,
the exact transformation between them with its regime, error bound, witnesses
and formal references.

This page gets you from `npm install` to your first evaluated equation in a few
minutes. The equation and constant catalogs themselves are described in the
[equation and constant catalog guide](catalog.md); every command, flag and
example is in the [CLI reference](../CLI.md).

## Install

```bash
npm install universal-physics-tensor
npx upt help
```

The npm package ships `dist/`, `bin/`, `data/`, the README and the licence, so
`npx upt help` works straight after the install and prints every command's
full usage and flags (not a one-line list). `upt help <command>` (or
`upt <command> --help`) prints that one command. An `e.g.` line appears only
when that command's help text has one.
Use a Node release that satisfies the package’s `engines.node` range.
Check it before installing with `npm view universal-physics-tensor engines.node`.

## First five minutes

These are the same five commands as the README's "First five minutes" section.
Run them in order; each one introduces a different part of the tool.

```bash
npx upt eval "2*pi*sqrt(1/9.81)"
npx upt derive period:time length:length gravity:acceleration --formula "2*pi*sqrt(length/gravity)"
npx upt explain hawking-temperature mass=1Msun
npx upt evaluate be-63 mu_e=2
npx upt search pendulum
```

`upt eval "2*pi*sqrt(1/9.81)"` prints the small-angle period of a 1-metre
pendulum, in seconds:

```text
2.0060666807106475
```

`upt derive` reads the dimensions you declare for each variable, checks your
formula against them, recovers the dimensionless 2π prefactor, and names the
canonical pendulum period:

```text
  dimensionally determined up to a constant:  period ∝ length^0.5·gravity^-0.5
  formula dimension: [time]  ✓ homogeneous, matches target
  formula MATCHES the dimensional form — recovered prefactor ≈ 6.28318530717959
  ✓ agrees with CE-pendulum-period (Pendulum period), prefactor included: yours/canonical = 1 at 3 fixed points
```

`upt explain hawking-temperature mass=1Msun` prints the Hawking temperature of
a solar-mass black hole through the two recorded derivation routes of bridge
BE-42 (agreement by construction, not an independent check):

```text
  'hawking-temperature' is over-determined from {mass}: 2 derivation routes (be-42, be-42-via-rs) restate ONE bridge (BE-42). They agree (relative spread 0.0e+0) — agreement by construction, not an independent check. Recovered value: 6.16842971641034e-8 K [highly-speculative]. Dimensionally, those inputs alone do not fix it — the encoded formula carries dimensionful constants.
  derivations:
    - be-42 (Hawking temperature T_H = ℏc³/(8πGMk_B)) = 6.16842971641034e-8 K [highly-speculative]
    - be-42-via-rs (Hawking temperature T_H = ℏc/(4π k_B r_s)) = 6.16842971641034e-8 K [highly-speculative]  [from leaves: mass]
```

`upt evaluate be-63 mu_e=2` evaluates the Chandrasekhar mass of an ideal
degenerate gas with mean molecular weight per electron μ_e = 2 (a
carbon/oxygen white dwarf), about 1.456 solar masses:

```text
● be-63  Chandrasekhar mass
  inputs: mu_e=2
    mu_e [dimensionless] mean-molecular-weight-per-electron μ_e — 2 for a carbon/oxygen white dwarf
  mass [kg] = 2.895722231692708e+30 — Chandrasekhar mass M = (ω₃⁰ √(3π)/2) (ℏc/G)^{3/2} (μ_e m_u)^{−2}
```

(Evaluate prints one more line, a note about the exact reduced Planck constant
`hbar` carries — see [the catalog guide's constants section](catalog.md#the-constant-registry).)

The closing line of a search report lists the corpus sizes; the guide leaves
counts to the command itself, since they move whenever the catalog moves.
`upt search pendulum` names the canonical pendulum period, the pendulum model,
and the linear atlas bridge:

```text
upt search pendulum — 3 match(es); every word matched
  matched by words, symbols and genuine aliases; an equal dimension is never a match (a radius is not a wavelength)

canonical equations:
  CE-pendulum-period Pendulum period — target period [time]; inputs: length [length], gravity [acceleration]  [words in: id, name]
      inspect: upt explain period --source=canonical

atlas models:
  model-pendulum [oscillators]  [words in: id]
      inspect: upt regime oscillators · upt path model-pendulum <to-model>

atlas bridges:
  ab-pendulum-linear approximation [oscillators]: model-pendulum → model-spring  [words in: id, models]
      inspect: upt atlas ab-pendulum-linear
```

## Render one symbolic equation

Run `npx upt symbolic` to inspect both composed equations, their units and
the provenance of each constant. Install the optional SciEngJS peer alongside
UPT to send a single equation to stdout as a standalone SVG or presentation
MathML document.

```bash
npm install @danielsimonjr/sciengjs
npx upt symbolic --chain=CT-1 --render=svg
npx upt symbolic --chain=CT-1b --simplify --render=mathml
```

Append `> energy.svg` to the first rendering command to save the Landauer
erasure energy. The second renders the Hawking temperature after substituting
the Schwarzschild radius and simplifying. Use the exact chain ID in each
case. Omit both rendering flags for the full report, or use `--json` alone
to read both LaTeX forms programmatically. A rendered equation omits the
report's physical assumptions and confidence information.

## Run the CLI from a clone

For development, clone the repository and [install Bun](https://bun.sh/install).
Use the version that `packageManager` specifies in [package.json](../../package.json).
From the repository root,

- `bun install` installs the dependencies,
- `bun run build` compiles TypeScript to `dist/`,
- and `node bin/upt.mjs <command>` runs the CLI from the clone exactly as
  `npx upt <command>` runs the installed package.

Use `bun install --frozen-lockfile` to reproduce the dependency graph in
`bun.lock`, including the private workbench package.

## Where to go next

- [The equation and constant catalog guide](catalog.md) — what lives in the
  bridge catalog, the canonical registry and the atlas, and how the physical
  constants are named, sourced and used in formulas.
- [The API reference](api.md) — every public export of the package, generated
  from the source TSDoc.
- [`docs/CLI.md`](../CLI.md) — every command, every flag, generated from the
  registry. The reference shows a registry example for each command; that is
  independent of whether `upt help <command>` includes an `e.g.` line.
- [The tutorials](tutorials/evaluate-a-bridge.md) — runnable walkthroughs
  ([evaluate a bridge](tutorials/evaluate-a-bridge.md), [units](tutorials/units.md),
  [search and explain](tutorials/search-and-explain.md)) whose code and output
  the test suite executes.
