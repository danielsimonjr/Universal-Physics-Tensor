[Universal Physics Tensor Reference](../../index.md) / [canonical](index.md) / CanonicalForms

# CanonicalForms

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/canonical/canonical-equation.ts:57`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/canonical/canonical-equation.ts#L57)

**Usage**

```ts
interface CanonicalForms
```

Disambiguators for forms that share a dimensional signature (finding F3).

## Import

```ts
import type { CanonicalForms } from 'universal-physics-tensor';
```

## TypeScript Signatures

```ts
interface CanonicalForms
```

## Public Members

<a id="member-areaorradius"></a>
- `readonly areaOrRadius?: "radius" | "area"` — Bekenstein–Hawking depends on horizon AREA, not radius.
<a id="member-logbase"></a>
- `readonly logBase?: "e" | "2" | "10"` — Landauer uses the NATURAL log.
<a id="member-quantitykind"></a>
- `readonly quantityKind?: "flux" | "power" | "energy"` — Stefan–Boltzmann `j=σT⁴` is a FLUX; luminosity `L=σAT⁴` changes σ.

## See Also

[`CanonicalDomain`](CanonicalDomain.md) · [`CanonicalEquation`](CanonicalEquation.md) · [`EpistemicStatus`](EpistemicStatus.md) · [`FieldEquationNode`](FieldEquationNode.md) · [`SourcedGroupPrefactor`](SourcedGroupPrefactor.md) · [`SourcedPrefactor`](SourcedPrefactor.md)

## Reference

- [Public API index](../../../API.md)
- [canonical category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/canonical/canonical-equation.ts#L57`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/canonical/canonical-equation.ts#L57)

<!-- END GENERATED -->
