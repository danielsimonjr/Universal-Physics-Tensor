# Persona dogfood sessions

A round exercises the published package from the perspective of a model persona. Session dates and package versions identify the environment behind each observation. Treat a report as a test of the interface. It supplies no independent human review of the physics.

## The rotation

Choose a discipline from the rotation below. The reference sessions illustrate each role. Keep the rotation position and next assignment in [NOTES.md](../../NOTES.md).

1. Engineering physicist: devices, circuits, sensors, applied mechanics (session 10).
2. Condensed-matter physicist: transport, superconductivity, band and phonon relations (session 11).
3. Plasma and space physicist: MHD, wave modes, kinetic and fluid closures (session 12).
4. Thermal and chemical engineer: heat and mass transfer, phase equilibria, dimensionless groups (session 13).
5. Relativist and astrophysicist: GR limits, radiative transfer, stellar structure (session 14).
6. Optics and photonics engineer: EM in media, dispersion, radiometry (session 15).
7. Acoustics and continuum-mechanics engineer: elasticity, fluid–structure, wave propagation (session 16).

Reports from other roles, including applied physicists, students and library users, use the same evidence standard.

## What a round runs against

Install the published npm package in an empty directory with `npm install universal-physics-tensor@latest`. Run the installed CLI and library. Record the resolved package version, inputs, commands, observed results and negative controls. A local build can differ from the published artifact.

## From reports to fixes and records

1. Record candidate bridges and bugs separately. A **standard** bridge relates quantities in one domain. A **cross-domain** bridge joins two domains. Explain which coefficient, functional form or physical identification dimensional analysis leaves open.
2. Review related observations with the owner and group fixes by root cause. Use [ACTIVE.md](../../ACTIVE.md) for work assignments.
3. Keep proposals unadjudicated until reviewed. Follow the [formal-reference procedure](../../WORKFLOWS.md#adding-or-changing-a-lean-formalref-lean4-physjs) for Lean statements, their scope and the axiom audit. The [manifest](../../formal/lean/manifest.json) links statements to the [local Lean sources](../../lean/).
4. Record accepted bridges in the [catalog](../../data/bridge-catalog.json). Only a cross-domain bridge receives an individual specification write-up.

## Report template

File: `docs/persona-sessions/<date>-<persona>-bridges-session-<n>.md`

```
# <Persona> dogfood, session <n>, <date>

Persona: <name> (rotation position <k> of 7, or "outside the rotation")
Package under test: universal-physics-tensor@<version> (installed from npm)

## What was run
## Candidate bridges (unproven)
### Standard
### Cross-domain
## Bugs found (for the joint review)
## Negative results
```

After the round, update the persona line in `NOTES.md` so the next round picks the next persona.
