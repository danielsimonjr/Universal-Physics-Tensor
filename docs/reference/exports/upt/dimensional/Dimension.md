[Universal Physics Tensor Reference](../../index.md) / [dimensional](index.md) / Dimension

# Dimension

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/dimensional/types.ts:19`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/types.ts#L19)

**Usage**

```ts
interface Dimension
```

SI dimensional types.

## Import

```ts
import type { Dimension } from 'universal-physics-tensor';
```

## Details

- Base dimensions per BIPM SI Brochure, 9th edition (2019), Table 3: length L, mass M, time T, electric current I, thermodynamic temperature Theta, amount of substance N, luminous intensity J.
- Named-dimension constants below are derived per NIST SP 811 (2008) §4 (derived SI units) and standard physics references:
- Goldstein, "Classical Mechanics" 3rd ed.
- Sakurai, "Modern Quantum Mechanics" 2nd ed.
- Wald, "General Relativity" (1984)
- All exponents are stored as `number` (allowing rational e.g. 1/2 if needed).

### TypeScript signatures

```ts
interface Dimension
```

## Public Members

<a id="member-l"></a>
- `L: number` — Length (metre, m).
<a id="member-m"></a>
- `M: number` — Mass (kilogram, kg).
<a id="member-t"></a>
- `T: number` — Time (second, s).
<a id="member-i"></a>
- `I: number` — Electric current (ampere, A).
<a id="member-theta"></a>
- `Theta: number` — Thermodynamic temperature (kelvin, K).
<a id="member-n"></a>
- `N: number` — Amount of substance (mole, mol).
<a id="member-j"></a>
- `J: number` — Luminous intensity (candela, cd).

## See Also

[`CAPACITANCE`](../../atlas/dimensional/CAPACITANCE.md) · [`INDUCTANCE`](../../atlas/dimensional/INDUCTANCE.md) · [`RESISTANCE`](../../atlas/dimensional/RESISTANCE.md) · [`SPRING_CONSTANT`](../../atlas/dimensional/SPRING_CONSTANT.md) · [`ACCELERATION`](ACCELERATION.md) · [`ACTION`](ACTION.md)

## Reference

- [Public API index](../../../API.md)
- [dimensional category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/dimensional/types.ts#L19`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/dimensional/types.ts#L19)

<!-- END GENERATED -->
