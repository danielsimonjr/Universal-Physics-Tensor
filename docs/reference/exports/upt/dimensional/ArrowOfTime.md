[Universal Physics Tensor Reference](../../index.md) / [dimensional](index.md) / ArrowOfTime

# ArrowOfTime

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** type · **Entry:** `.` · **Source:** [`src/dimensional/gauge-field.ts:62`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/dimensional/gauge-field.ts#L62)

**Usage**

```ts
type ArrowOfTime
```

Arrow-of-time tag for an electromagnetic gauge potential.

## Import

```ts
import type { ArrowOfTime } from 'universal-physics-tensor';
```

## Details

- `'retarded'`  — propagator uses the retarded Green's function   (∝ Liénard-Wiechert advanced solution); causal, future-directed. - `'advanced'`  — propagator uses the advanced Green's function   (∝ Liénard-Wiechert retarded solution); anti-causal, past-directed. - `'symmetric'` — half-retarded + half-advanced combination   (Wheeler-Feynman's A_μ = (1/2)[A_μ^ret + A_μ^adv]).

## TypeScript Signatures

```ts
type ArrowOfTime = 'retarded' | 'advanced' | 'symmetric';
```

## See Also

[`GaugeFieldNode`](GaugeFieldNode.md) · [`TimeSymmetryPredicateNode`](TimeSymmetryPredicateNode.md) · [`TimeSymmetryPredicateValidationResult`](TimeSymmetryPredicateValidationResult.md) · [`validateGaugeField`](validateGaugeField.md) · [`validateTimeSymmetryPredicate`](validateTimeSymmetryPredicate.md)

## Reference

- [Public API index](../../../API.md)
- [dimensional category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/dimensional/gauge-field.ts#L62`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/dimensional/gauge-field.ts#L62)

<!-- END GENERATED -->
