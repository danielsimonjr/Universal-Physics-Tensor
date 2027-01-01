[Universal Physics Tensor Reference](../../index.md) / [canonical](index.md) / EpistemicStatus

# EpistemicStatus

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** type · **Entry:** `.` · **Source:** [`src/canonical/canonical-equation.ts:47`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/canonical/canonical-equation.ts#L47)

**Usage**

```ts
type EpistemicStatus
```

The strongest claim an entry supports:   - `dimensional`          — only the dimensional signature (L0).   - `scalar-up-to-constant`— the algebraic form, leading constant aside (L1).   - `fully-quantitative`   — the complete relation incl. the constant.

## Import

```ts
import type { EpistemicStatus } from 'universal-physics-tensor';
```

## TypeScript Signatures

```ts
type EpistemicStatus =
  | 'dimensional'
  | 'scalar-up-to-constant'
  | 'fully-quantitative';
```

## See Also

[`CanonicalDomain`](CanonicalDomain.md) · [`CanonicalEquation`](CanonicalEquation.md) · [`CanonicalForms`](CanonicalForms.md) · [`FieldEquationNode`](FieldEquationNode.md) · [`SourcedGroupPrefactor`](SourcedGroupPrefactor.md) · [`SourcedPrefactor`](SourcedPrefactor.md)

## Reference

- [Public API index](../../../API.md)
- [canonical category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/canonical/canonical-equation.ts#L47`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/canonical/canonical-equation.ts#L47)

<!-- END GENERATED -->
