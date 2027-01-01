[Universal Physics Tensor Reference](../../index.md) / [atlas](index.md) / composeBounds

# composeBounds

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `./atlas` · **Source:** [`src/atlas/error-algebra.ts:53`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/atlas/error-algebra.ts#L53)

**Usage**

```ts
composeBounds(outer, inner)
```

Compose two bounds, `outer` after `inner`.

## Import

```ts
import { composeBounds } from 'universal-physics-tensor/atlas';
```

## Details

- **Throws:** RangeError when either pair has a `K` or `delta` that is not a finite number ≥ 0.

### TypeScript signatures

```ts
function composeBounds(outer: BoundPair, inner: BoundPair): BoundPair
```

## See Also

[`BoundPair`](BoundPair.md) · [`composeBoundPath`](composeBoundPath.md) · [`ComposedPath`](ComposedPath.md) · [`IDENTITY_BOUND`](IDENTITY_BOUND.md)

## Reference

- [Public API index](../../../API.md)
- [atlas category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/atlas/error-algebra.ts#L53`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/atlas/error-algebra.ts#L53)

<!-- END GENERATED -->
