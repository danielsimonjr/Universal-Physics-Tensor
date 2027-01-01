[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / FitResult

# FitResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `./probe` · **Source:** [`src/composition/probe/fit.ts:16`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/probe/fit.ts#L16)

**Usage**

```ts
interface FitResult
```

The prefactor fit of one candidate, with its exploratory and holdout errors.

## Import

```ts
import type { FitResult } from 'universal-physics-tensor/probe';
```

## Details

### TypeScript signatures

```ts
interface FitResult
```

## Public Members

<a id="member-prefactor"></a>
- `readonly prefactor: number` — *Unverified: no doc comment*
<a id="member-prefactorstderr"></a>
- `readonly prefactorStderr: number | null` — Standard error of the prefactor from the residual scatter of the exploratory rows (MathTS `ols`, one column, no intercept); null below two finite rows or when the form is zero on every row.
<a id="member-exploratoryrmse"></a>
- `readonly exploratoryRmse: number` — *Unverified: no doc comment*
<a id="member-nexploratory"></a>
- `readonly nExploratory: number` — *Unverified: no doc comment*
<a id="member-holdoutrmse"></a>
- `readonly holdoutRmse: number | null` — *Unverified: no doc comment*
<a id="member-nholdout"></a>
- `readonly nHoldout: number` — *Unverified: no doc comment*
<a id="member-holdoutsupported"></a>
- `readonly holdoutSupported: boolean` — *Unverified: no doc comment*

## See Also

[`BackendCandidate`](BackendCandidate.md) · [`BackendRequest`](BackendRequest.md) · [`BackendResponse`](BackendResponse.md) · [`CorpusComparisonResult`](CorpusComparisonResult.md) · [`CorpusMatch`](CorpusMatch.md) · [`DesignBounds`](DesignBounds.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/probe/fit.ts#L16`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/probe/fit.ts#L16)

<!-- END GENERATED -->
