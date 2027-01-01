[Universal Physics Tensor Reference](../../index.md) / [atlas](index.md) / ComposedPath

# ComposedPath

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `./atlas` · **Source:** [`src/atlas/error-algebra.ts:60`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/atlas/error-algebra.ts#L60)

**Usage**

```ts
interface ComposedPath
```

Result of composeBoundPath.

## Import

```ts
import type { ComposedPath } from 'universal-physics-tensor/atlas';
```

## Details

### TypeScript signatures

```ts
interface ComposedPath
```

## Public Members

<a id="member-bound"></a>
- `readonly bound: BoundPair` — *Unverified: no doc comment*
<a id="member-terminal"></a>
- `readonly terminal: boolean` — True when the path ended on a step with no Lipschitz constant: `bound` covers the prefix, and nothing is claimed past the final step.

## See Also

[`BoundPair`](BoundPair.md) · [`composeBoundPath`](composeBoundPath.md) · [`composeBounds`](composeBounds.md) · [`IDENTITY_BOUND`](IDENTITY_BOUND.md)

## Reference

- [Public API index](../../../API.md)
- [atlas category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/atlas/error-algebra.ts#L60`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/atlas/error-algebra.ts#L60)

<!-- END GENERATED -->
