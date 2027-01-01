[Universal Physics Tensor Reference](../../index.md) / [atlas](index.md) / atlas

# atlas

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** namespace · **Entry:** `.` · **Source:** [`src/atlas/public.ts:18`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/atlas/public.ts#L18)

**Usage**

```ts
atlas
```

> **Unverified:** no doc comment in source.

## Import

```ts
import { atlas } from 'universal-physics-tensor';
```

## TypeScript Signatures

```ts
namespace atlas {
  type ApproximationBound;
  const ATLAS_FAMILIES: readonly AtlasFamily[];
  const ATLAS_RECORD_SCHEMA_VERSION: "0";
  interface AtlasBridge;
  interface AtlasFamily;
  interface AtlasModel;
  interface AtlasRejection;
  interface BoundPair;
  function composeBoundPath(bounds: readonly (BoundPair | null)[]): ComposedPath;
  function composeBounds(outer: BoundPair, inner: BoundPair): BoundPair;
  interface ComposedPath;
  function composeRelation(first: RelationType, second: RelationType): CompositionResult;
  const COMPOSITION_TABLE: Readonly<Record<RelationType, Readonly<Record<RelationType, CompositionResult>>>>;
  type CompositionResult;
  type Counterexample;
  type EvidenceTag;
  type FormalFidelity;
  interface FormalRef;
  type FormalRefKind;
  const IDENTITY_BOUND: BoundPair;
  type LimitCharacter;
  class MissingDeltaAtError;
  class MissingHorizonError;
  class MissingLipschitzError;
  const NO_COMPOSITE_CLAIM: "no-composite-claim";
  type NoCompositeClaim;
  interface NormTransport;
  type Regime;
  type RegimeCheck;
  function regimeHolds(regime: Regime, groupValues: Readonly<Record<string, number>>): RegimeCheck;
  type RegimeInequality;
  type RelationType;
  interface Witness;
}
```

## Public Members

<a id="member-approximationbound"></a>
- `type ApproximationBound` — A Lipschitz-plus-offset error bound with a mandatory horizon.
<a id="member-atlas-families"></a>
- `const ATLAS_FAMILIES: readonly AtlasFamily[]` — All atlas families, admitted.
<a id="member-atlas-record-schema-version"></a>
- `const ATLAS_RECORD_SCHEMA_VERSION: "0"` — Record major version of a family record: the `schemaVersion` field of the family files (`oscillators.json`, `diffusion.json`, `waves.json`) and of each `families[]` entry of `atlas.json`, which the package ships under `data/atlas/`. A reader compares that field against this value. The top-level `schemaVersion` of `atlas.json` and the `schemaVersion` of `witness-results.json` are literals of their own modules, not this constant. `atlas.jsonld` and `qudt-resolution.json` carry no `schemaVersion`. No public function emits this value; the serializer that writes the family records is internal.
<a id="member-atlasbridge"></a>
- `interface AtlasBridge` — Field set = Blueprint v2 §3.1 Bridge record + citations.
<a id="member-atlasfamily"></a>
- `interface AtlasFamily` — One atlas family: its models, the bridges between them, and the claimed bridges that were refuted. A rejection is evidence, not an omission, so it travels with the family rather than being dropped.
<a id="member-atlasmodel"></a>
- `interface AtlasModel` — One model in the atlas.  Omit unrecorded boundary data, initial data and symmetries. An explicit empty list means the model has no conditions of that kind.
<a id="member-atlasrejection"></a>
- `interface AtlasRejection` — A claimed bridge the atlas records as REJECTED, with the reason.
<a id="member-boundpair"></a>
- `interface BoundPair` — The `K`/`delta` pair an `ApproximationBound` composes through.
<a id="member-composeboundpath"></a>
- `function composeBoundPath(bounds: readonly (BoundPair | null)[]): ComposedPath` — Fold a path of bounds in TRAVERSAL order — `[b1, b2]` means b1 then b2, so the composite is `b2 ∘ b1`.  A `null` entry is a step whose Lipschitz constant is unknown. It is tolerated only as the LAST entry, where it terminates the claim; anywhere else the composite would be unbounded, and {@link MissingLipschitzError} is thrown rather than a number invented for it.
<a id="member-composebounds"></a>
- `function composeBounds(outer: BoundPair, inner: BoundPair): BoundPair` — Compose two bounds, `outer` after `inner`.
<a id="member-composedpath"></a>
- `interface ComposedPath` — Result of {@link composeBoundPath}.
<a id="member-composerelation"></a>
- `function composeRelation(first: RelationType, second: RelationType): CompositionResult` — The relation a chain of two bridges asserts, or `'no-composite-claim'` when the composition table makes no assertion for that pair.
<a id="member-composition-table"></a>
- `const COMPOSITION_TABLE: Readonly<Record<RelationType, Readonly<Record<RelationType, CompositionResult>>>>` — Every row of every column, written out. `Record<RelationType, …>` makes the exhaustiveness structural: a ninth `RelationType` member fails to compile here rather than silently acquiring a row of `'no-composite-claim'`.
<a id="member-compositionresult"></a>
- `type CompositionResult` — The result of composing two relations: a relation type, or no composite claim.
<a id="member-counterexample"></a>
- `type Counterexample` — A case a bridge does not cover, and the witness that shows it.
<a id="member-evidencetag"></a>
- `type EvidenceTag` — What kind of support a record carries. Carried only if its witness passes.
<a id="member-formalfidelity"></a>
- `type FormalFidelity` — How a formal reference's statement was checked against the physics it claims to state (Phase 4 design note §3).  - `'two-formalizers'` — two people formalized it independently and agreed. - `'back-translation'` — a reviewer who had not seen the source translated   the formal statement back to prose and it matched. - `'sanity-lemmas'` — the statement was instantiated on known cases in   `tests/atlas/formal-sanity.test.ts`. A PhysJS reference carries it only   when its key is in `PHYSJS_SANITY_LEMMA_KEYS` and its manifest row is   also reviewed (below). - `'reviewed-manifest'` — the manifest row (key, theorem, kind, covers   line, proof status, axioms, nested statements) was read against the   bridge it keys and pinned by its hash in `src/atlas/physjs-reviewed.ts`;   `physjsFormalRef` recomputes the hash and emits this value only on a   match. The statement was not instantiated on a known case. - `'unreviewed'` — recorded, not checked. **Earns no tag, by construction.**   A PhysJS key whose row is not in the reviewed table, or that is ahead of   the catalog, derives this value.  No value here is hand-set on a record: `physjsFormalRef` derives it.
<a id="member-formalref"></a>
- `interface FormalRef` — A machine-checked counterpart of a record's claim in a proof assistant.  A proof of the WRONG statement proves nothing about the physics, so the reference carries its `fidelity` — how anyone knows the formal statement says what the bridge says. `formally-proved` is derived from `kind` and `fidelity` and never set. A property and a cross-check are shown under their own labels and are not a proved bridge.
<a id="member-formalrefkind"></a>
- `type FormalRefKind` — One of {@link FORMAL_REF_KINDS}. A PhysJS reference takes the `kind` its manifest entry records.
<a id="member-identity-bound"></a>
- `const IDENTITY_BOUND: BoundPair` — The two-sided identity of {@link composeBounds}: an exact, error-free map.
<a id="member-limitcharacter"></a>
- `type LimitCharacter` — Whether the limit a bridge takes is regular or singular.
<a id="member-missingdeltaaterror"></a>
- `class MissingDeltaAtError` — Thrown when an `approximation` bound is built without the machine form of its `delta`.  A distinct type rather than a reuse of `MissingHorizonError`: the horizon of such a record is present and correct, and reporting a missing horizon for it would send the next reader to the one field that is not the defect.
<a id="member-missinghorizonerror"></a>
- `class MissingHorizonError` — Thrown when an `ApproximationBound` is built without its machine horizon.
<a id="member-missinglipschitzerror"></a>
- `class MissingLipschitzError` — Thrown when a bound path has no Lipschitz constant anywhere but at its end.
<a id="member-no-composite-claim"></a>
- `const NO_COMPOSITE_CLAIM: "no-composite-claim"` — The `'no-composite-claim'` value `composeRelation` returns when the chain asserts nothing.
<a id="member-nocompositeclaim"></a>
- `type NoCompositeClaim` — What `composeRelation` returns when the chain asserts nothing.
<a id="member-normtransport"></a>
- `interface NormTransport` — An exact bridge's declaration of how its map acts on ONE norm, in ONE direction: a bound stated in `from` about `fromModel` becomes a bound in `to` about `toModel`, multiplied by `K`. Design: `docs/planning/ADR-transported-norm-composition.md`.  Without a declaration an exact map contributes the identity in no norm, and a route through it after a normed bound carries no bound (`'norm-not-stated'`). A declaration licenses exactly the norm and direction it names; every other norm, and the reverse direction, stay refused.
<a id="member-regime"></a>
- `type Regime` — Where in parameter space a model or bridge is claimed to apply.
<a id="member-regimecheck"></a>
- `type RegimeCheck` — Whether a regime's inequalities were satisfied, violated, or could not be checked.
<a id="member-regimeholds"></a>
- `function regimeHolds(regime: Regime, groupValues: Readonly<Record<string, number>>): RegimeCheck` — Check a regime against measured group values.  A group with no supplied value, or a non-finite one, is UNCHECKED — not violated and not satisfied. See {@link RegimeCheck} for why the distinction is load-bearing. A regime with no inequalities returns `true` with `checked: 0`: there was nothing to check and nothing went unchecked, so the claim "every inequality was checked and satisfied" is vacuously true rather than unknown, and `checked` says that nothing was checked. A caller that counts coverage reads `checked`, never `ok` alone.  A violation outranks an absence: once one inequality is CHECKED and fails, the regime does not hold, whatever the unmeasured coordinates would say.
<a id="member-regimeinequality"></a>
- `type RegimeInequality` — One inequality on a regime coordinate, a π-group or a dimensionless input.
<a id="member-relationtype"></a>
- `type RelationType` — The relation a bridge asserts between its premises and its conclusion.
<a id="member-witness"></a>
- `interface Witness` — A named check that supports a record, and the test file that runs it.

## Reference

- [Public API index](../../../API.md)
- [atlas category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/atlas/public.ts#L18`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/atlas/public.ts#L18)

<!-- END GENERATED -->
