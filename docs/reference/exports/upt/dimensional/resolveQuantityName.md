[Universal Physics Tensor Reference](../../index.md) / [dimensional](index.md) / resolveQuantityName

# resolveQuantityName

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`universal-physics-tensor`](https://www.npmjs.com/package/universal-physics-tensor)

**Kind:** function · **Entry:** `.` · **Source:** [`src/dimensional/formula-names.ts:231`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/dimensional/formula-names.ts#L231)

**Usage**

```ts
resolveQuantityName(name, catalogNames, edgeAliases)
```

The catalog or parameter name `name` means.

## Import

```ts
import { resolveQuantityName } from 'universal-physics-tensor';
```

## Details

- A literal name wins, then an `_`/`-` swap, then an edge alias whose target is in `catalogNames`, then the member of {@link SYNONYM_GROUPS} that the catalog holds. `null` when none of those is in the catalog. `T` is temperature when that name is in the catalog; the pendulum period is named `period`, not `T`.

## TypeScript Signatures

```ts
function resolveQuantityName(name: string, catalogNames: ReadonlySet<string>, edgeAliases?: ReadonlyMap<string, string>): string | null
```

## See Also

[`ACCELERATION`](ACCELERATION.md) · [`ACTION`](ACTION.md) · [`add`](add.md) · [`AffineTemperature`](AffineTemperature.md) · [`AmbiguousUnitError`](AmbiguousUnitError.md) · [`AREA`](AREA.md)

## Reference

- [Public API index](../../../API.md)
- [dimensional category index](index.md)
- [`universal-physics-tensor` on npm](https://www.npmjs.com/package/universal-physics-tensor)
- Source [`src/dimensional/formula-names.ts#L231`](https://github.com/danielsimonjr/Universal-Physics-Tensor/blob/3087a6071758fcfbf709b73b6df413af5b20abcc/src/dimensional/formula-names.ts#L231)

<!-- END GENERATED -->
