[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / CoefficientUnsetError

# CoefficientUnsetError

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** class · **Entry:** `.` · **Source:** [`src/composition/edge.ts:236`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/composition/edge.ts#L236)

**Usage**

```ts
new CoefficientUnsetError(id, formula)
```

The edge's coefficient has no sourced number and its group is unbound.

## Import

```ts
import { CoefficientUnsetError } from 'universal-physics-tensor';
```

## Details

- `evaluateEdge` throws this. `evaluateRelation` records it as `kind: 'unset'` and does not return a number.

## TypeScript Signatures

```ts
class CoefficientUnsetError
new CoefficientUnsetError(id: string, formula: string): CoefficientUnsetError
```

## Public Members

<a id="member-id"></a>
- `readonly id: string` — *Unverified: no doc comment*
<a id="member-formula"></a>
- `readonly formula: string` — *Unverified: no doc comment*
<a id="member-name"></a>
- `name: string` — *Unverified: no doc comment*
<a id="member-message"></a>
- `message: string` — *Unverified: no doc comment*
<a id="member-stack"></a>
- `stack?: string` — *Unverified: no doc comment*
<a id="member-cause"></a>
- `cause?: unknown` — *Unverified: no doc comment*

## See Also

[`BridgeEdge`](BridgeEdge.md) · [`CompositionAliasError`](CompositionAliasError.md) · [`CompositionDimensionError`](CompositionDimensionError.md) · [`CompositionJunctionError`](CompositionJunctionError.md) · [`EdgeConfidence`](EdgeConfidence.md) · [`evaluateEdge`](evaluateEdge.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/edge.ts#L236`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/composition/edge.ts#L236)

<!-- END GENERATED -->
