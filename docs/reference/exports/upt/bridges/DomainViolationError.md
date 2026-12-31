[Universal Physics Tensor Reference](../../index.md) / [bridges](index.md) / DomainViolationError

# DomainViolationError

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** class · **Entry:** `.` · **Source:** [`src/bridges/evaluation-errors.ts:173`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/bridges/evaluation-errors.ts#L173)

**Usage**

```ts
new DomainViolationError(id, violations, context)
```

Evaluation refused: the inputs fall outside the relation's validity domain. The error lists only the conditions that failed, each with the input keys it reads and their values; the message is rendered from them, so it cannot name a condition the check did not run.

## Import

```ts
import { DomainViolationError } from 'universal-physics-tensor';
```

## Details

- Honest deviation from design D-3's "domain-incompatible at compose time": domain predicates are opaque functions, so incompatibility is detectable only at evaluation. This error is thrown by `evaluateEdge`, by a catalog evaluator, and by composed edges internally, not by `composeEdges`.

## TypeScript Signatures

```ts
class DomainViolationError
new DomainViolationError(id: string, violations: readonly DomainViolation[], context?: string): DomainViolationError
```

## Public Members

<a id="member-id"></a>
- `readonly id: string` — *Unverified: no doc comment*
<a id="member-violations"></a>
- `readonly violations: readonly DomainViolation[]` — *Unverified: no doc comment*
<a id="member-context"></a>
- `readonly context?: string` — *Unverified: no doc comment*
<a id="member-name"></a>
- `name: string` — *Unverified: no doc comment*
<a id="member-message"></a>
- `message: string` — *Unverified: no doc comment*
<a id="member-stack"></a>
- `stack?: string` — *Unverified: no doc comment*
<a id="member-cause"></a>
- `cause?: unknown` — *Unverified: no doc comment*

## See Also

[`ConstantInputError`](ConstantInputError.md) · [`DomainInput`](DomainInput.md) · [`DomainViolation`](DomainViolation.md) · [`DuplicateInputError`](DuplicateInputError.md) · [`InputTypeError`](InputTypeError.md) · [`MissingInputError`](MissingInputError.md)

## Reference

- [Public API index](../../../API.md)
- [bridges category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/bridges/evaluation-errors.ts#L173`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/bridges/evaluation-errors.ts#L173)

<!-- END GENERATED -->
