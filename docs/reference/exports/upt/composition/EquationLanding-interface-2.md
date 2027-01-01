[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / EquationLanding

# EquationLanding

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/composition/user-equation.ts:291`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/composition/user-equation.ts#L291)

**Usage**

```ts
interface EquationLanding
```

Where the injected user junction landed, computed from a built `VizModel`.

## Import

```ts
import type { EquationLanding } from 'universal-physics-tensor';
```

## TypeScript Signatures

```ts
interface EquationLanding
```

## Public Members

<a id="member-isolated"></a>
- `readonly isolated: boolean` — *Unverified: no doc comment*
<a id="member-clustersize"></a>
- `readonly clusterSize: number` — Junctions in the user equation's connected component (including itself).
<a id="member-anchored"></a>
- `readonly anchored: boolean` — The component holds a law/established junction (anchored to known physics).
<a id="member-sharedquantities"></a>
- `readonly sharedQuantities: readonly string[]` — User-equation quantities that also appear in a neighbouring junction.
<a id="member-connectedjunctionids"></a>
- `readonly connectedJunctionIds: readonly string[]` — Other junction ids in the user equation's component.

## See Also

[`analyzeUserEquation`](analyzeUserEquation.md) · [`AnalyzeUserEquationOptions`](AnalyzeUserEquationOptions.md) · [`EquationAnalysis`](EquationAnalysis.md) · [`EquationHint`](EquationHint.md) · [`equationLanding`](equationLanding.md) · [`parseUserEquation`](parseUserEquation.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/user-equation.ts#L291`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/composition/user-equation.ts#L291)

<!-- END GENERATED -->
