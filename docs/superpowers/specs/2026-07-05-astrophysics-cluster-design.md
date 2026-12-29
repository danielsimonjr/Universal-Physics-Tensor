# Astrophysics Bridge Cluster (BE-63…65): Design

**Physics review (2026-07-05).** Treat BE-63–65 as consistency checks.
Super-Chandrasekhar SNe reach 2.4–2.8 M_⊙, super-Eddington sources exist,
and BE-65 gives an order of magnitude. Exclude BE-66 because the TOV
maximum mass depends on the equation of state. Use M_Ch≈1.46 M_⊙
(m_u convention) and L_Edd(M_⊙)≈1.26e31 W.

## Motivation

These stellar-astrophysics examples exercise the gravitational force axis.
They do not test the topology, statistics or symmetry gates.

## Part 1 — Closed-form evaluators and the rejected TOV proposal

Same pattern as BE-55…62: catalog entry + evaluator + `EXPECTED_DIMENSION_BY_BRIDGE` +
orphan-signature allowlist, no AST round-trip. Every bridge Adam/Eve-vetted, every number
primary-source-verified before encoding (the BE-11/BE-55 lesson).

| id | bridge | equation | evaluator out | confrontation |
|---|---|---|---|---|
| BE-63 | **Chandrasekhar mass** | M_Ch = (ω₃⁰√(3π)/2)(ℏc/G)^{3/2}(μ_e m_H)⁻² | mass [M] | ≈1.4 M_⊙ vs white-dwarf mass scale, with super-Chandrasekhar exceptions |
| BE-64 | **Eddington luminosity** | L_Edd = 4πGM m_p c/σ_T | power [L²MT⁻³] | AGN/X-ray-binary luminosity scale, with super-Eddington exceptions |
| BE-65 | **Jeans mass** | M_J = (5k_BT/Gμm_H)^{3/2}(3/4πρ)^{1/2} | mass [M] | molecular-cloud fragmentation scale (CONSISTENCY + order-of-magnitude caveat) |
| Rejected proposal | **TOV neutron-star max mass** | M_TOV (EOS-dependent, ≈2.2–2.9 M_⊙) | mass [M] | observed max pulsar mass ~2.08 M_⊙ (PSR J0740+6620) < M_TOV (CONSISTENCY BOUND + EOS caveat) |

**Physics-correctness flags for the vet (honest-claude):**
- BE-63 μ_e is the mean molecular weight per electron (2 for C/O white dwarfs). Verify ω₃⁰≈2.018
  (Lane-Emden n=3) and M_Ch≈1.44 M_⊙ against Chandrasekhar 1931 / Shapiro-Teukolsky.
- BE-64 uses the Thomson cross-section σ_T=6.6524587×10⁻²⁹ m²; verify L_Edd(M_⊙)≈1.26×10³¹ W.
- Jeans mass gives an order-of-magnitude collapse criterion. The TOV range (2.2–2.9 M_⊙) depends on the equation of state. The rejected TOV proposal is not a catalog assignment.

## Part 2 — Axis measurement (confirmatory, expected null)

These quantities carry gravitational force (gated) + cosmological/classical scale; they do NOT
carry topology/statistics/symmetry. Re-run `auditAxisDiscrimination` to confirm the ungated
axes are unchanged (still `fires=0`) — a one-line confirmation, not a new result. No graph
tagging of new-axis attributes (there is none to add honestly).

## Testing & invariants

- Check the evaluator, confrontation and catalog entry for each included bridge.
- Check `DATA_CONFRONTED_IDS`, dimensional signatures, membership, catalog JSON, goldens and public-surface snapshots.
- Run the full gate and DGT checks.

## Non-goals (YAGNI + honesty)

- No axis-gate flips (astrophysics populates only the already-gated gravity axis).
- No AST encodings (closed-form evaluators only).
- Restrict this cluster to BE-63, BE-64 and BE-65.
