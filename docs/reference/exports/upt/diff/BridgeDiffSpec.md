[Universal Physics Tensor Reference](../../index.md) / [diff](index.md) / BridgeDiffSpec

# BridgeDiffSpec

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/diff/bridge-gradient.ts:35`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/diff/bridge-gradient.ts#L35)

**Usage**

```ts
interface BridgeDiffSpec
```

Specification of a differentiable bridge: which parameters can vary, in what order the gradient reports them, the fixed inputs, and the bridge's scalar evaluator.

## Import

```ts
import type { BridgeDiffSpec } from 'universal-physics-tensor';
```

## Details

- `paramNames` is the report order. For a Shapiro-delay spec with `paramNames: ['M_kg', 'R_far_m', 'R_near_m']`, the gradient returned by `bridgeGradientNumerical` has keys in that insertion order.

### TypeScript signatures

```ts
interface BridgeDiffSpec<Input>
```

## Public Members

<a id="member-bridgeid"></a>
- `readonly bridgeId: string` — Catalog id used in error messages (for example the relation that uses the covariant-eikonal method).
<a id="member-name"></a>
- `readonly name: string` — Display name (e.g., 'Shapiro time delay').
<a id="member-paramnames"></a>
- `readonly paramNames: readonly (keyof Input & string)[]` — Which Input keys vary, in report order. All names must be present in the frozen `Input` struct as `number`-valued keys.
<a id="member-defaults"></a>
- `readonly defaults: Partial<Input>` — The non-differentiable input fields (those NOT in `paramNames`). The evaluator receives `defaults` merged with the varying params.
<a id="member-evaluate"></a>
- `readonly evaluate: (input: Input) => number` — The bridge's scalar evaluator.
<a id="member-stepfloors"></a>
- `readonly stepFloors?: Readonly<Partial<Record<keyof Input & string, number>>>` — The smallest magnitude the relative step is taken against, per parameter: for `|x| < floor` the step is `floor·relStep`. A parameter that is zero at a point of interest (an eccentricity on a circular orbit) needs its scale stated here, because a relative step at zero is no step. A parameter not named here has no floor: the step is `|x|·relStep`, and `x = 0` is refused.

## See Also

[`bridgeGradientNumerical`](bridgeGradientNumerical.md) · [`BridgeNumericalGradientResult`](BridgeNumericalGradientResult.md) · [`astDifferentiableBridgeIds`](astDifferentiableBridgeIds.md) · [`ASTGradientResult`](ASTGradientResult.md) · [`bridgeGradientAST`](bridgeGradientAST.md) · [`bridgeGradientASTById`](bridgeGradientASTById.md)

## Reference

- [Public API index](../../../API.md)
- [diff category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/diff/bridge-gradient.ts#L35`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/diff/bridge-gradient.ts#L35)

<!-- END GENERATED -->
