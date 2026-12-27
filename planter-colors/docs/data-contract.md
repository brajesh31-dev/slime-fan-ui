# Planter Colors: actual DOM state and data contract

[Implementation](../planter-colors.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#flower` | select; no declared attributes | read selected decorative shade on empty click |
| `#reset` | button; no declared attributes | click: empty planters |

- `#flower`: Turquoise (`Turquoise`), Pink (`Pink`), Golden (`Golden`)

## Declared outputs

- `#summary` (span)
- `#planters` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Six initially empty local cells. Selected Turquoise/Pink/Golden label determines illustrative flower when empty clicked; occupied click clears it. Summary count nonempty. Clear empties all and keeps selection. No actual plants, cultivation, chemicals, planting procedure, property or physical garden planning.

## Edge behavior

Selection change affects future empty placements only, does not repaint occupied. To change color clear then add. No per-color count, undo, storage, horticultural advice or export. Model is decorative.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
