[Universal Physics Tensor Reference](../../index.md) / [core](index.md) / H0_SI

# H0_SI

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** const · **Entry:** `.` · **Source:** [`src/core/constants.ts:120`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/core/constants.ts#L120)

**Usage**

```ts
H0_SI
```

Hubble parameter H₀ (s⁻¹).

## Import

```ts
import { H0_SI } from 'universal-physics-tensor';
```

## Details

- Planck 2018 TT,TE,EE+lowE+lensing best estimate: 67.4 km/s/Mpc. The conversion to Hz is `Unit.exactScale('km/s/Mpc')` rounded once — the same exact-scale path `convertValue('67.4km/s/Mpc', 'Hz')` delegates to. Calling `convertValue` from this file is a layer-order violation (`core/` cannot import `dimensional/units.ts`).

### TypeScript signatures

```ts
const H0_SI: number
```

## See Also

[`ALPHA`](ALPHA.md) · [`B_WIEN_SI`](B_WIEN_SI.md) · [`BCS_GAP_RATIO`](BCS_GAP_RATIO.md) · [`C_SI`](C_SI.md) · [`E_SI`](E_SI.md) · [`G_SI`](G_SI.md)

## Reference

- [Public API index](../../../API.md)
- [core category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/core/constants.ts#L120`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/core/constants.ts#L120)

<!-- END GENERATED -->
