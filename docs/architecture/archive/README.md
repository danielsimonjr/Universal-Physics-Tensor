# Architecture archive

Use these audits, baselines, reviews and design notes to reconstruct a
decision. Interpret a count, test result or unresolved question against
the revision recorded in that document. Keep the original inputs,
responses, corrections and retractions together.

## Finding evidence

- For a bridge-audit verdict, follow the [inspection and retractions](bridge-audit/FIX-SPEC.md)
  back to the [catalog snapshot](bridge-audit/bridge-catalog-current.json),
  prompts and responses. The snapshot belongs to that audit.
- For a claim about the checkout, look up the catalog entry in
  [the source catalog](../../../data/bridge-catalog.json) and resolve its
  formal key in [the proof manifest](../../../formal/lean/manifest.json).
  Distinguish a theorem about a property or limit from a proof of a bridge.
- For open scientific questions, consult [the gap analysis](../../planning/Bridge-Gap-Inference.md).
  For the engineering backlog, use [ACTIVE.md](../../../ACTIVE.md).

## Audit references

The 2026-06-11 audit recorded two false positives caused by treating
archived findings as claims about the checkout. For the 2026-10-02
proof inventory, the reference revision is PhysJS
`2e09357f9674bc60b60b378155a1623c27dc7b04`. Use that revision to interpret
the inventory's theorem names and classifications.
