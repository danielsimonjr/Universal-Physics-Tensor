[Universal Physics Tensor Reference](../../index.md) / [canonical](index.md) / SourcedPrefactor

# SourcedPrefactor

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/canonical/canonical-equation.ts:67`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/canonical/canonical-equation.ts#L67)

**Usage**

```ts
interface SourcedPrefactor
```

One sourced prefactor: the exact dimensionless factor and the verbatim text it is read from.

## Import

```ts
import type { SourcedPrefactor } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface SourcedPrefactor
```

## Public Members

<a id="member-value"></a>
- `readonly value: number` — *Unverified: no doc comment*
<a id="member-quote"></a>
- `readonly quote: string` — Verbatim source text the factor is read from.
<a id="member-locator"></a>
- `readonly locator: string` — Where the quote is: page, revision id and wikitext line.

## See Also

[`CanonicalDomain`](CanonicalDomain.md) · [`CanonicalEquation`](CanonicalEquation.md) · [`CanonicalForms`](CanonicalForms.md) · [`EpistemicStatus`](EpistemicStatus.md) · [`FieldEquationNode`](FieldEquationNode.md) · [`SourcedGroupPrefactor`](SourcedGroupPrefactor.md)

## Reference

- [Public API index](../../../API.md)
- [canonical category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/canonical/canonical-equation.ts#L67`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/canonical/canonical-equation.ts#L67)

<!-- END GENERATED -->
