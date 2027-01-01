[Universal Physics Tensor Reference](../../index.md) / [numerical](index.md) / parsePhysics

# parsePhysics

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/numerical/formula-registry.ts:54`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/numerical/formula-registry.ts#L54)

**Usage**

```ts
parsePhysics(text, dims)
```

Parse physics text to a dimensional `ExprNode` + its inferred dimension. The single public string→`ExprNode` entry point.

## Import

```ts
import { parsePhysics } from 'universal-physics-tensor';
```

## Details

- **Throws:** FormulaDimensionError on a parse error or non-homogeneity.

### TypeScript signatures

```ts
function parsePhysics(text: string, dims: Readonly<Record<string, Dimension>>): Promise<ParsedPhysics>
```

## See Also

[`bianchiResidual`](bianchiResidual.md) · [`checkKillingEquation`](checkKillingEquation.md) · [`ChristoffelAccess`](ChristoffelAccess.md) · [`ChristoffelAtFn`](ChristoffelAtFn.md) · [`computeKretschmann`](computeKretschmann.md) · [`CovariantEikonalInputs`](CovariantEikonalInputs.md)

## Reference

- [Public API index](../../../API.md)
- [numerical category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/numerical/formula-registry.ts#L54`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/numerical/formula-registry.ts#L54)

<!-- END GENERATED -->
