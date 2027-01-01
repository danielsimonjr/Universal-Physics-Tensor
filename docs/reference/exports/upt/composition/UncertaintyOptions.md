[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / UncertaintyOptions

# UncertaintyOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/composition/uncertainty.ts:36`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/composition/uncertainty.ts#L36)

**Usage**

```ts
interface UncertaintyOptions
```

Optional extras for {@link propagateUncertainty}.

## Import

```ts
import type { UncertaintyOptions } from 'universal-physics-tensor';
```

## Details

- The bound describes model error. The propagated sigma describes random spread. Callers decide how to combine these quantities.

## TypeScript Signatures

```ts
interface UncertaintyOptions
```

## Public Members

<a id="member-bound"></a>
- `readonly bound?: ApproximationBound` — An approximation bound for the map the edge stands in for. Its `delta` — the uniform model error in `bound.norm` — is NOT folded into `sigma`. The result carries `value`, `sigma` and `delta` as separate fields: a bias bound and a random spread are different kinds of error, so the caller combines them.  `bound.K` is deliberately NOT used. The Lipschitz constant composes bounds ALONG A PATH (`atlas/error-algebra`); applying it here would rescale a sigma this edge already differentiates directly, double-counting the sensitivity the partials measure.  ⚠ The caller is asserting that `bound.norm` is commensurate with the edge's output quantity. Nothing here can check that — no edge records a norm — so supplying a bound whose norm is a RELATIVE error against an absolute-valued edge produces a wrong number silently. Omit `bound` unless the norms genuinely match.

## See Also

[`propagateUncertainty`](propagateUncertainty.md) · [`UncertaintyResult`](UncertaintyResult.md) · [`adjudicationFor`](adjudicationFor.md) · [`ADJUDICATIONS`](ADJUDICATIONS.md) · [`AliasDisposition`](AliasDisposition.md) · [`analyzeUserEquation`](analyzeUserEquation.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/uncertainty.ts#L36`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/composition/uncertainty.ts#L36)

<!-- END GENERATED -->
