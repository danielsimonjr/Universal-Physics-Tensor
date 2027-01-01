[Universal Physics Tensor Reference](../../index.md) / [bridges](index.md) / RejectedBridgeAdjudication

# RejectedBridgeAdjudication

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/bridges/rejected.ts:19`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/bridges/rejected.ts#L19)

**Usage**

```ts
interface RejectedBridgeAdjudication
```

A NOT-A-BRIDGE adjudication record.

## Import

```ts
import type { RejectedBridgeAdjudication } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface RejectedBridgeAdjudication
```

## Public Members

<a id="member-beid"></a>
- `readonly beId: number` — *Unverified: no doc comment*
<a id="member-name"></a>
- `readonly name: string` — *Unverified: no doc comment*
<a id="member-verdict"></a>
- `readonly verdict: "not-a-bridge"` — *Unverified: no doc comment*
<a id="member-reason"></a>
- `readonly reason: string` — Why the endpoints do NOT differ in regime attributes.
<a id="member-citation"></a>
- `readonly citation: string` — *Unverified: no doc comment*

## See Also

[`REJECTED_BRIDGE_ADJUDICATIONS`](REJECTED_BRIDGE_ADJUDICATIONS.md) · [`REJECTED_BRIDGE_IDS`](REJECTED_BRIDGE_IDS.md) · [`adjudicateBridgeEntry`](adjudicateBridgeEntry.md) · [`adjudicateCatalog`](adjudicateCatalog.md) · [`AdjudicationVerdict`](AdjudicationVerdict.md) · [`BRIDGE_EQUATIONS`](BRIDGE_EQUATIONS.md)

## Reference

- [Public API index](../../../API.md)
- [bridges category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/bridges/rejected.ts#L19`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/bridges/rejected.ts#L19)

<!-- END GENERATED -->
