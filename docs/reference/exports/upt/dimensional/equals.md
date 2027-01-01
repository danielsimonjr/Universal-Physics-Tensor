[Universal Physics Tensor Reference](../../index.md) / [dimensional](index.md) / equals

# equals

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/dimensional/algebra.ts:89`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/algebra.ts#L89)

**Usage**

```ts
equals(a, b)
```

True iff two dimensions have equal exponents on every base, within `EXPONENT_TOL` so floating-point round-off in fractional exponents does not read as unequal.

## Import

```ts
import { equals } from 'universal-physics-tensor';
```

## Details

- Unrolled over the 7 bases (no iterator / dynamic-key access) and short-circuiting — `equals` is on the hot path (every `add`/`subtract`, and `format`'s named-dimension scan calls it per entry). Stays distinct from `linkage.ts`'s exact `dimEqual` to tolerate round-off in fractional powers.

### TypeScript signatures

```ts
function equals(a: Dimension, b: Dimension): boolean
```

## See Also

[`add`](add.md) · [`divide`](divide.md) · [`format`](format.md) · [`multiply`](multiply.md) · [`power`](power.md) · [`subtract`](subtract.md)

## Reference

- [Public API index](../../../API.md)
- [dimensional category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/dimensional/algebra.ts#L89`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/algebra.ts#L89)

<!-- END GENERATED -->
