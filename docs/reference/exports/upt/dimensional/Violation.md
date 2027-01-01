[Universal Physics Tensor Reference](../../index.md) / [dimensional](index.md) / Violation

# Violation

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/dimensional/validator.ts:113`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/validator.ts#L113)

**Usage**

```ts
interface Violation
```

One dimensional violation that validation found in an expression.

## Import

```ts
import type { Violation } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface Violation
```

## Public Members

<a id="member-location"></a>
- `location: string` — Tree path, e.g. "args[1].args[0]". Empty string for the root.
<a id="member-expected"></a>
- `expected: Dimension` — *Unverified: no doc comment*
<a id="member-actual"></a>
- `actual: Dimension` — *Unverified: no doc comment*
<a id="member-note"></a>
- `note: string` — *Unverified: no doc comment*
<a id="member-severity"></a>
- `severity?: "error" | "warning"` — v0.3.5: absent ⇒ 'error'. 'warning'-severity violations do not fail validation (ValidationResult.ok stays true) but are still reported.

## See Also

[`validate`](validate.md) · [`validateEquation`](validateEquation.md) · [`validateInverseMetricPair`](validateInverseMetricPair.md) · [`ValidationResult`](ValidationResult.md)

## Reference

- [Public API index](../../../API.md)
- [dimensional category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/dimensional/validator.ts#L113`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/validator.ts#L113)

<!-- END GENERATED -->
