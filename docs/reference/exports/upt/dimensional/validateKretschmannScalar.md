[Universal Physics Tensor Reference](../../index.md) / [dimensional](index.md) / validateKretschmannScalar

# validateKretschmannScalar

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/dimensional/curvature-invariants.ts:99`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/dimensional/curvature-invariants.ts#L99)

**Usage**

```ts
validateKretschmannScalar(node)
```

Validate a `kretschmann-scalar` node.

## Import

```ts
import { validateKretschmannScalar } from 'universal-physics-tensor';
```

## Details

- Re-enters `validateRiemannTensor` for the embedded `riemann` sub-node (so its index-variance, metric-signature, and label-disjointness checks all fire). Discards the Riemann's free-index map — K is a full contraction and every index disappears. Mirrors the `validateRicciTensor` pattern in curvature.ts for embedded-Riemann structural validation.
- Throws:   - Everything `validateRiemannTensor` throws (PartialDerivativeIndexVarianceError,     MetricSignatureError, IndexLabelCollisionError) propagated from the     embedded Riemann check.
- Returns:   - `{ dim: [L⁻⁴], freeIndices: empty Map }` — scalar, no free indices.

## TypeScript Signatures

```ts
function validateKretschmannScalar(node: KretschmannScalarNode): KretschmannScalarValidationResult
```

## See Also

[`KretschmannScalarValidationResult`](KretschmannScalarValidationResult.md) · [`ACCELERATION`](ACCELERATION.md) · [`ACTION`](ACTION.md) · [`add`](add.md) · [`AffineTemperature`](AffineTemperature.md) · [`AmbiguousUnitError`](AmbiguousUnitError.md)

## Reference

- [Public API index](../../../API.md)
- [dimensional category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/dimensional/curvature-invariants.ts#L99`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/dimensional/curvature-invariants.ts#L99)

<!-- END GENERATED -->
