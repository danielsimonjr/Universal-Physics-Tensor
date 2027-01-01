[Universal Physics Tensor Reference](../../index.md) / [numerical](index.md) / NumericalRawResult

# NumericalRawResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/numerical/index.ts:75`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/numerical/index.ts#L75)

**Usage**

```ts
interface NumericalRawResult
```

Result of `evaluateNumericalRaw` — carries a live `EngineTensor` for chaining workloads; the caller must `dispose()` it.

## Import

```ts
import type { NumericalRawResult } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface NumericalRawResult
```

## Public Members

<a id="member-value"></a>
- `readonly value: EngineTensor` — *Unverified: no doc comment*
<a id="member-dim"></a>
- `readonly dim: Dimension` — *Unverified: no doc comment*
<a id="member-freeindices"></a>
- `readonly freeIndices: ReadonlyMap<string, { upper: number; lower: number; }>` — *Unverified: no doc comment*
<a id="member-warnings"></a>
- `readonly warnings: readonly Violation[]` — *Unverified: no doc comment*
<a id="member-dispose"></a>
- `dispose(): void` — *Unverified: no doc comment*

## See Also

[`evaluateNumerical`](evaluateNumerical.md) · [`evaluateNumericalRaw`](evaluateNumericalRaw.md) · [`EvaluateOptions`](EvaluateOptions.md) · [`NumericalResult`](NumericalResult.md)

## Reference

- [Public API index](../../../API.md)
- [numerical category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/numerical/index.ts#L75`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/numerical/index.ts#L75)

<!-- END GENERATED -->
