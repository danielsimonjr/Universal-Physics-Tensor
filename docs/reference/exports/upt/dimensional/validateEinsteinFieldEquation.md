[Universal Physics Tensor Reference](../../index.md) / [dimensional](index.md) / validateEinsteinFieldEquation

# validateEinsteinFieldEquation

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/dimensional/einstein-equation.ts:155`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/dimensional/einstein-equation.ts#L155)

**Usage**

```ts
validateEinsteinFieldEquation(node)
```

Validate an `einstein-equation` node.

## Import

```ts
import { validateEinsteinFieldEquation } from 'universal-physics-tensor';
```

## Details

- Checks three predicates (Decision #3):
- 1. **Free-index agreement** — G_μν (lhs) and T_μν (rhs) must share the    same two lower index labels (extracted from EinsteinTensorNode's embedded    Riemann, following the Carroll Eq. 3.91 contraction convention).    Throws an Error with "index label" in the message on mismatch.
- 2. **Per-component dim equality** — T_μν.componentDim must equal    [M·L⁻¹·T⁻²] so that (8πG/c⁴)·T_μν ~ [L⁻²]. Throws an Error with    "dimension" in the message on mismatch.
- 3. **Symmetry agreement** — T_μν must have `symmetry: 'symmetric'`. Throws    an Error with "symmetry" in the message if not.
- Note: `lhs.riemann` structural validation is intentionally deferred to the `einstein-tensor` case arm in `validator.ts::infer()` — this function is a pure predicate-level check, not a full recursive walk.

## TypeScript Signatures

```ts
function validateEinsteinFieldEquation(node: EinsteinFieldEquationNode): EinsteinFieldEquationValidationResult
```

## Examples

**In[1]:=**
```ts
import { validateEinsteinFieldEquation } from 'universal-physics-tensor';
import type {
  EinsteinFieldEquationNode,
  EinsteinTensorNode,
  StressEnergyTensorNode,
} from 'universal-physics-tensor';

// Minimal EFE node (G_μν = κ T_μν, Λ = 0)
const efeNode: EinsteinFieldEquationNode = {
  kind: 'einstein-equation',
  lhs: { ... } as EinsteinTensorNode,    // G_μν from einstein()
  cosmological: null,                     // Λ = 0
  metric: { kind: 'metric-tensor', ... },
  rhs: {
    kind: 'stress-energy',
    symbol: 'T',
    indices: [
      { label: 'mu', variance: 'lower' },
      { label: 'nu', variance: 'lower' },
    ],
    symmetry: 'symmetric',
    componentDim: { L: -1, M: 1, T: -2, I: 0, Theta: 0, N: 0, J: 0 },
  },
  coupling: 'einstein',
};

const result = validateEinsteinFieldEquation(efeNode);
// result.dim = { L: -2, M: 0, T: 0, ... }  ([L⁻²])
// result.freeIndices.get('mu') = { upper: 0, lower: 1 }
```
*Not executed during generation.*

## See Also

[`EinsteinFieldEquationValidationResult`](EinsteinFieldEquationValidationResult.md) · [`ACCELERATION`](ACCELERATION.md) · [`ACTION`](ACTION.md) · [`add`](add.md) · [`AffineTemperature`](AffineTemperature.md) · [`AmbiguousUnitError`](AmbiguousUnitError.md)

## Reference

- [Public API index](../../../API.md)
- [dimensional category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/dimensional/einstein-equation.ts#L155`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/dimensional/einstein-equation.ts#L155)

<!-- END GENERATED -->
