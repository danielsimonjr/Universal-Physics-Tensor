[Universal Physics Tensor Reference](../../index.md) / [canonical](index.md) / RecoveryOutcome

# RecoveryOutcome

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/canonical/linkage.ts:32`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/canonical/linkage.ts#L32)

**Usage**

```ts
interface RecoveryOutcome
```

Best-effort numerical-recovery outcome.

## Import

```ts
import type { RecoveryOutcome } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
interface RecoveryOutcome
```

## Public Members

<a id="member-tested"></a>
- `readonly tested: boolean` — Both ASTs evaluated at every sample (no unresolved leaf).
<a id="member-maxrelerr"></a>
- `readonly maxRelErr: number` — Spread of the canonical/bridge value ratio across samples (0 ⇒ they agree up to a single constant factor). `NaN` when not tested.

## See Also

[`classifyLinkage`](classifyLinkage.md) · [`LinkageResult`](LinkageResult.md) · [`scanLinkages`](scanLinkages.md) · [`bridgesWithoutCanonicalPartner`](bridgesWithoutCanonicalPartner.md) · [`CANONICAL_BY_ID`](CANONICAL_BY_ID.md) · [`CANONICAL_EQUATIONS`](CANONICAL_EQUATIONS.md)

## Reference

- [Public API index](../../../API.md)
- [canonical category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/canonical/linkage.ts#L32`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/canonical/linkage.ts#L32)

<!-- END GENERATED -->
