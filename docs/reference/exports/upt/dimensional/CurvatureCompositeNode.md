[Universal Physics Tensor Reference](../../index.md) / [dimensional](index.md) / CurvatureCompositeNode

# CurvatureCompositeNode

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** type · **Entry:** `.` · **Source:** [`src/dimensional/curvature-composite.ts:140`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/dimensional/curvature-composite.ts#L140)

**Usage**

```ts
type CurvatureCompositeNode
```

Generic factory type for all curvature-composite AST nodes.

## Import

```ts
import type { CurvatureCompositeNode } from 'universal-physics-tensor';
```

## Details

- The intersection `{ kind: K } & S` retains the discriminant and the fields specific to each node kind.
- Usage (type alias): ```typescript type RicciTensorNode = CurvatureCompositeNode<'ricci-tensor', {   readonly riemann: RiemannTensorNode; }>; ```
- The intersection produces: ```typescript { readonly kind: 'ricci-tensor' } & { readonly riemann: RiemannTensorNode } // ≡ { readonly kind: 'ricci-tensor'; readonly riemann: RiemannTensorNode } ```

## TypeScript Signatures

```ts
type CurvatureCompositeNode<K extends CurvatureKind, S extends object> = {
  readonly kind: K;
} & S;
```

## See Also

[`CurvatureKind`](CurvatureKind.md) · [`ACCELERATION`](ACCELERATION.md) · [`ACTION`](ACTION.md) · [`add`](add.md) · [`AffineTemperature`](AffineTemperature.md) · [`AmbiguousUnitError`](AmbiguousUnitError.md)

## Reference

- [Public API index](../../../API.md)
- [dimensional category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/dimensional/curvature-composite.ts#L140`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/dimensional/curvature-composite.ts#L140)

<!-- END GENERATED -->
