[Universal Physics Tensor Reference](../../index.md) / [atlas](index.md) / AtlasModel

# AtlasModel

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `./atlas` · **Source:** [`src/atlas/model.ts:37`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/atlas/model.ts#L37)

**Usage**

```ts
interface AtlasModel
```

One model in the atlas.

## Import

```ts
import type { AtlasModel } from 'universal-physics-tensor/atlas';
```

## Details

- Omit unrecorded boundary data, initial data and symmetries. An explicit empty list means the model has no conditions of that kind.

### TypeScript signatures

```ts
interface AtlasModel
```

## Public Members

<a id="member-id"></a>
- `readonly id: string` — `'model-spring'`, `'model-lc'`, …
<a id="member-family"></a>
- `readonly family: string` — *Unverified: no doc comment*
<a id="member-statespace"></a>
- `readonly stateSpace: string` — *Unverified: no doc comment*
<a id="member-dynamics"></a>
- `readonly dynamics: string` — Display form of the ODE.
<a id="member-observables"></a>
- `readonly observables: readonly string[]` — *Unverified: no doc comment*
<a id="member-parameters"></a>
- `readonly parameters: readonly DimensionalVariable[]` — Dimensioned parameters.
<a id="member-dimensionlessinputs"></a>
- `readonly dimensionlessInputs: readonly string[]` — `'theta0'`, `'qa'` — declared with the zero dimension.
<a id="member-canonicalrefs"></a>
- `readonly canonicalRefs: readonly string[]` — `'CE-simple-harmonic-frequency'`, … — must resolve in `CANONICAL_EQUATIONS`.
<a id="member-regime"></a>
- `readonly regime: Regime` — *Unverified: no doc comment*
<a id="member-boundarydata"></a>
- `readonly boundaryData?: readonly string[]` — Boundary conditions the model is posed with, each as its stated display form (`'u(0, t) = u(L, t) = 0'`). **Omit when none is recorded** — an empty array would claim the model has no boundary conditions.
<a id="member-initialdata"></a>
- `readonly initialData?: readonly string[]` — Initial conditions the model is posed with (`'x(0) = x₀'`). Omit when none is recorded; see `boundaryData`.
<a id="member-symmetrygroup"></a>
- `readonly symmetryGroup?: string` — The symmetry group where it is known, as stated (`'SO(2)'`, `'time translation'`). Omit when unknown — Phase 3 records only symmetries a source states.

## See Also

[`ApproximationBound`](ApproximationBound.md) · [`ATLAS_FAMILIES`](ATLAS_FAMILIES.md) · [`ATLAS_RECORD_SCHEMA_VERSION`](ATLAS_RECORD_SCHEMA_VERSION.md) · [`AtlasBridge`](AtlasBridge.md) · [`AtlasFamily`](AtlasFamily.md) · [`AtlasRejection`](AtlasRejection.md)

## Reference

- [Public API index](../../../API.md)
- [atlas category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/atlas/model.ts#L37`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/atlas/model.ts#L37)

<!-- END GENERATED -->
