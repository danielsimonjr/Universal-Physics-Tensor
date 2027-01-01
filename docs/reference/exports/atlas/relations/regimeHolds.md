[Universal Physics Tensor Reference](../../index.md) / [relations](index.md) / regimeHolds

# regimeHolds

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `./atlas` · **Source:** [`src/relations/regime.ts:128`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/relations/regime.ts#L128)

**Usage**

```ts
regimeHolds(regime, groupValues)
```

Check a regime against measured group values.

## Import

```ts
import { regimeHolds } from 'universal-physics-tensor/atlas';
```

## Details

- A group with no supplied value, or a non-finite one, is UNCHECKED — not violated and not satisfied. See RegimeCheck for why the distinction is load-bearing. A regime with no inequalities returns `true` with `checked: 0`: there was nothing to check and nothing went unchecked, so the claim "every inequality was checked and satisfied" is vacuously true rather than unknown, and `checked` says that nothing was checked. A caller that counts coverage reads `checked`, never `ok` alone.
- A violation outranks an absence: once one inequality is CHECKED and fails, the regime does not hold, whatever the unmeasured coordinates would say.

### TypeScript signatures

```ts
function regimeHolds(regime: Regime, groupValues: Readonly<Record<string, number>>): RegimeCheck
```

## See Also

[`composeRelation`](composeRelation.md) · [`COMPOSITION_TABLE`](COMPOSITION_TABLE.md) · [`FormalFidelity`](FormalFidelity.md) · [`FormalRef`](FormalRef.md) · [`FormalRefKind`](FormalRefKind.md) · [`NO_COMPOSITE_CLAIM`](NO_COMPOSITE_CLAIM.md)

## Reference

- [Public API index](../../../API.md)
- [relations category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/relations/regime.ts#L128`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/relations/regime.ts#L128)

<!-- END GENERATED -->
