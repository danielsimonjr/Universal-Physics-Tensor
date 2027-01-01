[Universal Physics Tensor Reference](../../index.md) / [canonical](index.md) / CanonicalEquation

# CanonicalEquation

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/canonical/canonical-equation.ts:86`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/canonical/canonical-equation.ts#L86)

**Usage**

```ts
interface CanonicalEquation
```

A canonical (textbook) physics equation.

## Import

```ts
import type { CanonicalEquation } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface CanonicalEquation
```

## Public Members

<a id="member-id"></a>
- `readonly id: string` — Stable id, e.g. 'CE-newton-gravitation'.
<a id="member-name"></a>
- `readonly name: string` — *Unverified: no doc comment*
<a id="member-domain"></a>
- `readonly domain: CanonicalDomain` — *Unverified: no doc comment*
<a id="member-searchterms"></a>
- `readonly searchTerms?: readonly string[]` — Established alternate search terms for the equation.
<a id="member-bound"></a>
- `readonly bound?: "lower" | "upper"` — The scalar expression gives this bound on an observable.
<a id="member-formula-latex"></a>
- `readonly formula_latex: string` — LaTeX rendering (display only).
<a id="member-epistemicstatus"></a>
- `readonly epistemicStatus: EpistemicStatus` — *Unverified: no doc comment*
<a id="member-freedimensionlessgroups"></a>
- `readonly freeDimensionlessGroups: number` — 0 ⇒ the L0 monomial is fully determined; ≥1 ⇒ dimensions can't pin it.
<a id="member-dimensional"></a>
- `readonly dimensional: { readonly target: DimensionalVariable; readonly governing: readonly DimensionalVariable[]; readonly monomial: Readonly<Record<string, number>> | null; }` — *Unverified: no doc comment*
<a id="member-scalarast"></a>
- `readonly scalarAst?: ExprNode` — *Unverified: no doc comment*
<a id="member-fieldequation"></a>
- `readonly fieldEquation?: EinsteinFieldEquationNode` — *Unverified: no doc comment*
<a id="member-forms"></a>
- `readonly forms?: CanonicalForms` — *Unverified: no doc comment*
<a id="member-regime"></a>
- `readonly regime: TensorIndices` — L-layer cell coordinates.
<a id="member-assumptions"></a>
- `readonly assumptions: readonly string[]` — Implicit regime assumptions (e.g. 'blackbody equilibrium').
<a id="member-references"></a>
- `readonly references: readonly string[]` — *Unverified: no doc comment*
<a id="member-partnerbridges"></a>
- `readonly partnerBridges: readonly string[]` — Bridges this law is the intended correspondence partner for (advisory; the check itself is Sub-project B).
<a id="member-restatesbridge"></a>
- `readonly restatesBridge?: string` — Set when this law is LITERALLY a bridge's own relation (BH≡BE-21, …); Sub-project B uses it to discount the trivial X≡X match (finding F4).
<a id="member-holds"></a>
- `readonly holds?: string` — Validity condition over the governing names, in the holds grammar. Absent: permissive.
<a id="member-prefactor"></a>
- `readonly prefactor?: SourcedPrefactor` — The exact dimensionless prefactor in front of the AST or monomial, with its verbatim source.
<a id="member-groupprefactor"></a>
- `readonly groupPrefactor?: SourcedGroupPrefactor` — A prefactor that is a power of a dimensionless group the record does not carry (√γ).
<a id="member-unsetfactornote"></a>
- `readonly unsetFactorNote?: string` — Disclosure printed when the factor is unset: the textbook factor the unit monomial is not.
<a id="member-conventionnote"></a>
- `readonly conventionNote?: string` — Convention line a comparison prints beside this entry.
<a id="member-conventiongroup"></a>
- `readonly conventionGroup?: string` — Entries that share a group are one law under different conventions; a formula agreeing with any of them has matched that law.
<a id="member-targetaliases"></a>
- `readonly targetAliases?: readonly string[]` — Target names this entry answers to in a comparison besides its own target.
<a id="member-conventions"></a>
- `readonly conventions?: Conventions` — Sign/unit choices the equation depends on (first-law sign, metric signature, Fourier normalization, unit system, …). A canonical equation asserts no BETWEEN-model relation, so it takes `conventions` only — no `relation` and no `counterexamples`.
<a id="member-model"></a>
- `readonly model?: string` — The `Model` this equation is stated WITHIN (`'model-spring'`, …), as an `AtlasModel.id`. ROADMAP Phase 3 makes the model the unit rather than the equation; an entry whose model is not recorded omits the field rather than naming a plausible one.

## See Also

[`CanonicalDomain`](CanonicalDomain.md) · [`CanonicalForms`](CanonicalForms.md) · [`EpistemicStatus`](EpistemicStatus.md) · [`FieldEquationNode`](FieldEquationNode.md) · [`SourcedGroupPrefactor`](SourcedGroupPrefactor.md) · [`SourcedPrefactor`](SourcedPrefactor.md)

## Reference

- [Public API index](../../../API.md)
- [canonical category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/canonical/canonical-equation.ts#L86`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/canonical/canonical-equation.ts#L86)

<!-- END GENERATED -->
