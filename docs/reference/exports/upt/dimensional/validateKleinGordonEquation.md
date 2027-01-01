[Universal Physics Tensor Reference](../../index.md) / [dimensional](index.md) / validateKleinGordonEquation

# validateKleinGordonEquation

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/dimensional/klein-gordon-equation.ts:142`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/dimensional/klein-gordon-equation.ts#L142)

**Usage**

```ts
validateKleinGordonEquation(node)
```

Validate a `klein-gordon-equation` node.

## Import

```ts
import { validateKleinGordonEquation } from 'universal-physics-tensor';
```

## Details

- Three predicates (mirroring the field-equation-helpers pattern):
- 1. **Free-index agreement** — trivially passes (both sides are      rank-0; `validateFreeIndexLabelMatch` with empty arrays).   2. **Per-component dim equality** — m² and source J must      match the wave-operator's contribution.   3. **Symmetry agreement** — all participants are 'scalar'.
- Errors carry the keywords 'index label', 'dimension', 'symmetry' (consumers pattern-matching on the EFE error vocabulary stay green).

## TypeScript Signatures

```ts
function validateKleinGordonEquation(node: KleinGordonEquationNode): KleinGordonEquationValidationResult
```

## See Also

[`KleinGordonEquationNode`](KleinGordonEquationNode.md) · [`KleinGordonEquationValidationResult`](KleinGordonEquationValidationResult.md) · [`ScalarFieldNode`](ScalarFieldNode.md) · [`ACCELERATION`](ACCELERATION.md) · [`ACTION`](ACTION.md) · [`add`](add.md)

## Reference

- [Public API index](../../../API.md)
- [dimensional category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/dimensional/klein-gordon-equation.ts#L142`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/dimensional/klein-gordon-equation.ts#L142)

<!-- END GENERATED -->
