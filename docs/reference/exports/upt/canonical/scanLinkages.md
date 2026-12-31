[Universal Physics Tensor Reference](../../index.md) / [canonical](index.md) / scanLinkages

# scanLinkages

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/canonical/linkage.ts:211`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/canonical/linkage.ts#L211)

**Usage**

```ts
scanLinkages()
```

Scan every canonical entry (with a scalar-AST) against every bridge RHS, and return the non-`unrelated` results — the physicist's linkage worklist.

## Import

```ts
import { scanLinkages } from 'universal-physics-tensor';
```

## Details

- Each bridge's shape comes from the process-wide `bridgeShapes` table (validated and normal-formed once), and each canonical's normal-form is computed once per outer iteration (bridge-invariant); the inner loop then only compares pre-computed strings and dimensions.

## TypeScript Signatures

```ts
function scanLinkages(): LinkageResult[]
```

## See Also

[`classifyLinkage`](classifyLinkage.md) · [`LinkageResult`](LinkageResult.md) · [`RecoveryOutcome`](RecoveryOutcome.md) · [`bridgesWithoutCanonicalPartner`](bridgesWithoutCanonicalPartner.md) · [`CANONICAL_BY_ID`](CANONICAL_BY_ID.md) · [`CANONICAL_EQUATIONS`](CANONICAL_EQUATIONS.md)

## Reference

- [Public API index](../../../API.md)
- [canonical category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/canonical/linkage.ts#L211`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/canonical/linkage.ts#L211)

<!-- END GENERATED -->
