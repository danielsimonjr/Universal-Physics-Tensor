[Universal Physics Tensor Reference](../../index.md) / [atlas](index.md) / composeBoundPath

# composeBoundPath

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `./atlas` · **Source:** [`src/atlas/error-algebra.ts:84`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/atlas/error-algebra.ts#L84)

**Usage**

```ts
composeBoundPath(bounds)
```

Fold a path of bounds in TRAVERSAL order — `[b1, b2]` means b1 then b2, so the composite is `b2 ∘ b1`.

## Import

```ts
import { composeBoundPath } from 'universal-physics-tensor/atlas';
```

## Details

- A `null` entry is a step whose Lipschitz constant is unknown. It is tolerated only as the LAST entry, where it terminates the claim; anywhere else the composite would be unbounded, and MissingLipschitzError is thrown rather than a number invented for it.
- **Throws:** RangeError on an empty path: a path of nothing composes nothing, and returning the exact identity for it would state an error-free map where no map was given. A step that is not a bound throws through `composeBounds`.

### TypeScript signatures

```ts
function composeBoundPath(bounds: readonly (BoundPair | null)[]): ComposedPath
```

## See Also

[`BoundPair`](BoundPair.md) · [`composeBounds`](composeBounds.md) · [`ComposedPath`](ComposedPath.md) · [`IDENTITY_BOUND`](IDENTITY_BOUND.md)

## Reference

- [Public API index](../../../API.md)
- [atlas category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/atlas/error-algebra.ts#L84`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/atlas/error-algebra.ts#L84)

<!-- END GENERATED -->
