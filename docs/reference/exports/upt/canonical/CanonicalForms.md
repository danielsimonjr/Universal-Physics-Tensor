[Universal Physics Tensor Reference](../../index.md) / [canonical](index.md) / CanonicalForms

# CanonicalForms

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/canonical/canonical-equation.ts:57`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/canonical/canonical-equation.ts#L57)

**Usage**

```ts
interface CanonicalForms
```

Disambiguators for forms that share a dimensional signature (finding F3).

## Import

```ts
import type { CanonicalForms } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface CanonicalForms
```

## Public Members

<a id="member-areaorradius"></a>
- `readonly areaOrRadius?: "area" | "radius"` — Bekenstein–Hawking depends on horizon AREA, not radius.
<a id="member-logbase"></a>
- `readonly logBase?: "10" | "2" | "e"` — Landauer uses the NATURAL log.
<a id="member-quantitykind"></a>
- `readonly quantityKind?: "energy" | "flux" | "power"` — Stefan–Boltzmann `j=σT⁴` is a FLUX; luminosity `L=σAT⁴` changes σ.

## See Also

[`CanonicalDomain`](CanonicalDomain.md) · [`CanonicalEquation`](CanonicalEquation.md) · [`EpistemicStatus`](EpistemicStatus.md) · [`FieldEquationNode`](FieldEquationNode.md) · [`SourcedGroupPrefactor`](SourcedGroupPrefactor.md) · [`SourcedPrefactor`](SourcedPrefactor.md)

## Reference

- [Public API index](../../../API.md)
- [canonical category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/canonical/canonical-equation.ts#L57`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/canonical/canonical-equation.ts#L57)

<!-- END GENERATED -->
