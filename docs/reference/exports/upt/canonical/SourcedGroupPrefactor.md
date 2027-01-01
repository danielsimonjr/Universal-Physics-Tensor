[Universal Physics Tensor Reference](../../index.md) / [canonical](index.md) / SourcedGroupPrefactor

# SourcedGroupPrefactor

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/canonical/canonical-equation.ts:76`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/canonical/canonical-equation.ts#L76)

**Usage**

```ts
interface SourcedGroupPrefactor
```

A sourced prefactor that is `coefficient · group^exponent` of a dimensionless group the record does not carry.

## Import

```ts
import type { SourcedGroupPrefactor } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface SourcedGroupPrefactor
```

## Public Members

<a id="member-group"></a>
- `readonly group: string` — The group as the entry's formula names it (`'gamma'` for γ).
<a id="member-coefficient"></a>
- `readonly coefficient: number` — *Unverified: no doc comment*
<a id="member-exponent"></a>
- `readonly exponent: number` — *Unverified: no doc comment*
<a id="member-quote"></a>
- `readonly quote: string` — *Unverified: no doc comment*
<a id="member-locator"></a>
- `readonly locator: string` — *Unverified: no doc comment*

## See Also

[`CanonicalDomain`](CanonicalDomain.md) · [`CanonicalEquation`](CanonicalEquation.md) · [`CanonicalForms`](CanonicalForms.md) · [`EpistemicStatus`](EpistemicStatus.md) · [`FieldEquationNode`](FieldEquationNode.md) · [`SourcedPrefactor`](SourcedPrefactor.md)

## Reference

- [Public API index](../../../API.md)
- [canonical category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/canonical/canonical-equation.ts#L76`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/canonical/canonical-equation.ts#L76)

<!-- END GENERATED -->
