[Universal Physics Tensor Reference](../../index.md) / relations

# relations

<!-- BEGIN GENERATED (api-docs-gen) -->

7 public exports in category **relations**.

| Export | Kind | Description |
| --- | --- | --- |
| [`composeRelation`](composeRelation.md) | function | The relation a chain of two bridges asserts, or `'no-composite-claim'` when the composition table makes no assertion for that pair. |
| [`COMPOSITION_TABLE`](COMPOSITION_TABLE.md) | const | Every row of every column, written out. `Record<RelationType, …>` makes the exhaustiveness structural: a ninth `RelationType` member fails t |
| [`FormalFidelity`](FormalFidelity.md) | type | How a formal reference's statement was checked against the physics it claims to state (Phase 4 design note §3). |
| [`FormalRef`](FormalRef.md) | interface | A machine-checked counterpart of a record's claim in a proof assistant. |
| [`FormalRefKind`](FormalRefKind.md) | type | One of FORMAL_REF_KINDS. A PhysJS reference takes the `kind` its manifest entry records. |
| [`NO_COMPOSITE_CLAIM`](NO_COMPOSITE_CLAIM.md) | const | The `'no-composite-claim'` value `composeRelation` returns when the chain asserts nothing. |
| [`regimeHolds`](regimeHolds.md) | function | Check a regime against measured group values. |

<!-- END GENERATED -->
