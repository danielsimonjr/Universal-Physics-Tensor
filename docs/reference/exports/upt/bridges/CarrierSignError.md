[Universal Physics Tensor Reference](../../index.md) / [bridges](index.md) / CarrierSignError

# CarrierSignError

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** class · **Entry:** `.` · **Source:** [`src/bridges/carrier-sign.ts:18`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/bridges/carrier-sign.ts#L18)

**Usage**

```ts
new CarrierSignError(message)
```

Thrown when a positive transport coefficient would come out negative because the carrier charge and the mobility have opposite signs.

## Import

```ts
import { CarrierSignError } from 'universal-physics-tensor';
```

## TypeScript Signatures

```ts
class CarrierSignError
new CarrierSignError(message: string): CarrierSignError
```

## Public Members

<a id="member-name"></a>
- `name: string` — *Unverified: no doc comment*
<a id="member-message"></a>
- `message: string` — *Unverified: no doc comment*
<a id="member-stack"></a>
- `stack?: string` — *Unverified: no doc comment*
<a id="member-cause"></a>
- `cause?: unknown` — *Unverified: no doc comment*

## See Also

[`adjudicateBridgeEntry`](adjudicateBridgeEntry.md) · [`adjudicateCatalog`](adjudicateCatalog.md) · [`AdjudicationVerdict`](AdjudicationVerdict.md) · [`BRIDGE_EQUATIONS`](BRIDGE_EQUATIONS.md) · [`BridgeEquationEntry`](BridgeEquationEntry.md) · [`BridgeEquationStatus`](BridgeEquationStatus.md)

## Reference

- [Public API index](../../../API.md)
- [bridges category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/bridges/carrier-sign.ts#L18`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/bridges/carrier-sign.ts#L18)

<!-- END GENERATED -->
