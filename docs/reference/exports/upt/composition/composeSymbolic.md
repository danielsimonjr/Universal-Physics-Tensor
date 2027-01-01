[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / composeSymbolic

# composeSymbolic

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/composition/compose-symbolic.ts:159`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/compose-symbolic.ts#L159)

**Usage**

```ts
composeSymbolic(first, second, opts?)
```

Compose two bridges SYMBOLICALLY: substitute `first`'s `symbolic` form into the junction leaf of `second`'s, validate the composed AST's dimension, and return an Observable. Both operands must carry a `symbolic` form (else throws — fall back to `composeEdges` for numeric-only composition).

## Import

```ts
import { composeSymbolic } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
function composeSymbolic(first: BridgeEdge, second: BridgeEdge, opts?: ComposeSymbolicOptions): Observable
```

## See Also

[`ComposeSymbolicOptions`](ComposeSymbolicOptions.md) · [`Observable`](Observable.md) · [`SymbolicCompositionError`](SymbolicCompositionError.md) · [`adjudicationFor`](adjudicationFor.md) · [`ADJUDICATIONS`](ADJUDICATIONS.md) · [`AliasDisposition`](AliasDisposition.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/compose-symbolic.ts#L159`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/compose-symbolic.ts#L159)

<!-- END GENERATED -->
