[Universal Physics Tensor Reference](../../index.md) / [numerical](index.md) / parsePhysics

# parsePhysics

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/numerical/formula-registry.ts:54`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/numerical/formula-registry.ts#L54)

**Usage**

```ts
parsePhysics(text, dims)
```

Parse physics text to a dimensional `ExprNode` + its inferred dimension. The single public string→`ExprNode` entry point.

## Import

```ts
import { parsePhysics } from 'universal-physics-tensor';
```

## TypeScript Signatures

```ts
function parsePhysics(text: string, dims: Readonly<Record<string, Dimension>>): Promise<ParsedPhysics>
```

## See Also

[`bianchiResidual`](bianchiResidual.md) · [`checkKillingEquation`](checkKillingEquation.md) · [`ChristoffelAccess`](ChristoffelAccess.md) · [`ChristoffelAtFn`](ChristoffelAtFn.md) · [`computeKretschmann`](computeKretschmann.md) · [`CovariantEikonalInputs`](CovariantEikonalInputs.md)

## Reference

- [Public API index](../../../API.md)
- [numerical category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/numerical/formula-registry.ts#L54`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/numerical/formula-registry.ts#L54)

<!-- END GENERATED -->
