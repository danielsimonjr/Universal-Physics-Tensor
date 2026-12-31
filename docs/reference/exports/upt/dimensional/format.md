[Universal Physics Tensor Reference](../../index.md) / [dimensional](index.md) / format

# format

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/dimensional/algebra.ts:134`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/dimensional/algebra.ts#L134)

**Usage**

```ts
format(d)
```

Format a `Dimension` for human display.

## Import

```ts
import { format } from 'universal-physics-tensor';
```

## Details

- Strategy:   1. If `d` matches a named SI dimension exactly, return e.g. "[energy]".      "dimensionless" is rendered as "[1]" for compactness.   2. Otherwise emit the bracketed product form, e.g. "[M L^2 T^-2]".      Bases with exponent 0 are omitted; exponent 1 is written without "^1".

## TypeScript Signatures

```ts
function format(d: Dimension): string
```

## See Also

[`add`](add.md) · [`divide`](divide.md) · [`equals`](equals.md) · [`multiply`](multiply.md) · [`power`](power.md) · [`subtract`](subtract.md)

## Reference

- [Public API index](../../../API.md)
- [dimensional category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/dimensional/algebra.ts#L134`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/dimensional/algebra.ts#L134)

<!-- END GENERATED -->
