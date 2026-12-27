# Garden Paths: actual DOM state and data contract

[Implementation](../garden-paths.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#route` | select; no declared attributes | change: choose preset fictional drawing |

- `#route`: Market to garden (`direct`), Via fountain (`fountain`), Via orchard (`orchard`)

## Declared outputs

- `#summary` (span)
- `#path-map` (svg)
- `#distance` (p)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Three fixed decorative selections over four invented labels, not computed navigation. Render chosen preset line list, static nodes and labels; textual distance is rounded accumulated toy local length in fictional paces. Default direct one line, other choices two. These labels and values do not represent actual geographic places, target location, distances, travel, route decisions or safety.

## Edge behavior

Fixed preset choice only, no searching, arbitrary start/end or computed optimization. Rounded local drawing units cannot translate to geography. No travel, routing advice, map service, actual navigation, export or targeting.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
