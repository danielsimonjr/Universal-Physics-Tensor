[Universal Physics Tensor Reference](../../index.md) / [composition](index.md) / EnumerationOptions

# EnumerationOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** type · **Entry:** `.` · **Source:** [`src/composition/enumerate.ts:145`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/enumerate.ts#L145)

**Usage**

```ts
type EnumerationOptions
```

Options of enumerateCompositions: the compose options plus the registered and seed id sets.

## Import

```ts
import type { EnumerationOptions } from 'universal-physics-tensor';
```

## Details

### TypeScript signatures

```ts
type EnumerationOptions = ComposeOptions & {
  readonly registeredIds?: ReadonlySet<string>;
  /** When set, only these edge ids are walked, and symbolic pairs are split. */
  readonly seedIds?: ReadonlySet<string>;
};
```

## See Also

[`CompositionCandidate`](CompositionCandidate.md) · [`DispositionRequired`](DispositionRequired.md) · [`enumerateCompositions`](enumerateCompositions.md) · [`EnumerationReport`](EnumerationReport.md) · [`REGISTERED_COMPOSITION_IDS`](REGISTERED_COMPOSITION_IDS.md)

## Reference

- [Public API index](../../../API.md)
- [composition category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/composition/enumerate.ts#L145`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/021e1792f5d1fbd8a8644459c67be48bf19bff64/src/composition/enumerate.ts#L145)

<!-- END GENERATED -->
