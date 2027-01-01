[Universal Physics Tensor Reference](../../index.md) / [core](index.md) / GM_SUN_SI

# GM_SUN_SI

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** const · **Entry:** `.` · **Source:** [`src/core/constants.ts:164`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/core/constants.ts#L164)

**Usage**

```ts
GM_SUN_SI
```

Nominal solar gravitational parameter (GM)☉ (m³ s⁻²), IAU 2015 Resolution B3.

## Import

```ts
import { GM_SUN_SI } from 'universal-physics-tensor';
```

## Details

- The product GM☉ is known to about 10 significant digits, while G alone is known to about 5, so a confrontation that needs GM☉ takes this value rather than `G_SI × M_SUN_SI`: that product is 3.0e-4 too high, five times the VLBI 1σ on the solar-limb deflection. A mass that some evaluator requires in kg is `GM_SUN_SI / G_SI`, which reproduces G·M = GM☉ exactly.

### TypeScript signatures

```ts
const GM_SUN_SI: 132712440000000000000
```

## See Also

[`ALPHA`](ALPHA.md) · [`B_WIEN_SI`](B_WIEN_SI.md) · [`BCS_GAP_RATIO`](BCS_GAP_RATIO.md) · [`C_SI`](C_SI.md) · [`E_SI`](E_SI.md) · [`G_SI`](G_SI.md)

## Reference

- [Public API index](../../../API.md)
- [core category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/core/constants.ts#L164`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/core/constants.ts#L164)

<!-- END GENERATED -->
