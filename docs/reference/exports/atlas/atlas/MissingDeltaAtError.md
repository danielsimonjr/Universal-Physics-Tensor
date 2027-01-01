[Universal Physics Tensor Reference](../../index.md) / [atlas](index.md) / MissingDeltaAtError

# MissingDeltaAtError

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** class · **Entry:** `./atlas` · **Source:** [`src/atlas/types.ts:179`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/atlas/types.ts#L179)

**Usage**

```ts
new MissingDeltaAtError(message?)
```

Thrown when an `approximation` bound is built without the machine form of its `delta`.

## Import

```ts
import { MissingDeltaAtError } from 'universal-physics-tensor/atlas';
```

## Details

- A distinct type rather than a reuse of `MissingHorizonError`: the horizon of such a record is present and correct, and reporting a missing horizon for it would send the next reader to the one field that is not the defect.

### TypeScript signatures

```ts
class MissingDeltaAtError
new MissingDeltaAtError(message?: string): MissingDeltaAtError
new MissingDeltaAtError(message?: string, options?: ErrorOptions): MissingDeltaAtError
```

## See Also

[`ApproximationBound`](ApproximationBound.md) · [`AtlasBridge`](AtlasBridge.md) · [`AtlasRejection`](AtlasRejection.md) · [`Counterexample`](Counterexample.md) · [`EvidenceTag`](EvidenceTag.md) · [`LimitCharacter`](LimitCharacter.md)

## Reference

- [Public API index](../../../API.md)
- [atlas category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/atlas/types.ts#L179`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/atlas/types.ts#L179)

<!-- END GENERATED -->
