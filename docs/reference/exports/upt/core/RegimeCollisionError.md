[Universal Physics Tensor Reference](../../index.md) / [core](index.md) / RegimeCollisionError

# RegimeCollisionError

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** class · **Entry:** `.` · **Source:** [`src/core/regime-registry.ts:93`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/core/regime-registry.ts#L93)

**Usage**

```ts
new RegimeCollisionError(axis, tag, existing, incoming)
```

Thrown when `defineRegime` receives a spec that contradicts an already-registered (axis, tag) pair. Carries both specs for diagnosis. Per P5 Decision #4 + Eve-L1 reconciliation (idempotent re-registration with the SAME spec is allowed; collisions throw).

## Import

```ts
import { RegimeCollisionError } from 'universal-physics-tensor';
```

## TypeScript Signatures

```ts
class RegimeCollisionError
new RegimeCollisionError(axis: AxisName, tag: string, existing: RegimeValueBase, incoming: RegimeSpec): RegimeCollisionError
```

## Public Members

<a id="member-axis"></a>
- `readonly axis: AxisName` — *Unverified: no doc comment*
<a id="member-tag"></a>
- `readonly tag: string` — *Unverified: no doc comment*
<a id="member-name"></a>
- `name: string` — *Unverified: no doc comment*
<a id="member-message"></a>
- `message: string` — *Unverified: no doc comment*
<a id="member-stack"></a>
- `stack?: string` — *Unverified: no doc comment*
<a id="member-cause"></a>
- `cause?: unknown` — *Unverified: no doc comment*

## See Also

[`attachRegimesToCell`](attachRegimesToCell.md) · [`AxisConvenience`](AxisConvenience.md) · [`defineDimension`](defineDimension.md) · [`defineForce`](defineForce.md) · [`defineInformation`](defineInformation.md) · [`defineRegime`](defineRegime.md)

## Reference

- [Public API index](../../../API.md)
- [core category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/core/regime-registry.ts#L93`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/core/regime-registry.ts#L93)

<!-- END GENERATED -->
