[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / RawCandidate

# RawCandidate

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `./probe` · **Source:** [`src/composition/probe/generator.ts:24`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/probe/generator.ts#L24)

**Usage**

```ts
interface RawCandidate
```

A candidate that a generator emits, before scoring and falsification.

## Import

```ts
import type { RawCandidate } from 'universal-physics-tensor/probe';
```

## Details

### TypeScript signatures

```ts
interface RawCandidate
```

## Public Members

<a id="member-expression"></a>
- `readonly expression: ExprNode` — *Unverified: no doc comment*
<a id="member-monomial"></a>
- `readonly monomial: Readonly<Record<string, number>> | null` — *Unverified: no doc comment*
<a id="member-originnote"></a>
- `readonly originNote: string` — *Unverified: no doc comment*
<a id="member-powerlaw"></a>
- `readonly powerLaw?: PowerLawFit` — Set on a candidate the power-law fit produced: its exponents, their errors and R².

## See Also

[`BackendCandidate`](BackendCandidate.md) · [`BackendRequest`](BackendRequest.md) · [`BackendResponse`](BackendResponse.md) · [`CorpusComparisonResult`](CorpusComparisonResult.md) · [`CorpusMatch`](CorpusMatch.md) · [`DesignBounds`](DesignBounds.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/probe/generator.ts#L24`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/probe/generator.ts#L24)

<!-- END GENERATED -->
