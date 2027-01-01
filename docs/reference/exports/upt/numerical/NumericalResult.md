[Universal Physics Tensor Reference](../../index.md) / [numerical](index.md) / NumericalResult

# NumericalResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/numerical/index.ts:63`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/numerical/index.ts#L63)

**Usage**

```ts
interface NumericalResult
```

Plain-JS result of `evaluateNumerical`.

## Import

```ts
import type { NumericalResult } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface NumericalResult
```

## Public Members

<a id="member-value"></a>
- `readonly value: NestedArray` — *Unverified: no doc comment*
<a id="member-dim"></a>
- `readonly dim: Dimension` — *Unverified: no doc comment*
<a id="member-freeindices"></a>
- `readonly freeIndices: ReadonlyMap<string, { upper: number; lower: number; }>` — *Unverified: no doc comment*
<a id="member-warnings"></a>
- `readonly warnings: readonly Violation[]` — *Unverified: no doc comment*

## See Also

[`evaluateNumerical`](evaluateNumerical.md) · [`evaluateNumericalRaw`](evaluateNumericalRaw.md) · [`EvaluateOptions`](EvaluateOptions.md) · [`NumericalRawResult`](NumericalRawResult.md)

## Reference

- [Public API index](../../../API.md)
- [numerical category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/numerical/index.ts#L63`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/numerical/index.ts#L63)

<!-- END GENERATED -->
