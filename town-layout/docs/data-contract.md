# Town Layout: actual DOM state and data contract

[Implementation](../town-layout.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#feature` | select; no declared attributes | read selected toy feature on empty plot click |
| `#reset` | button; no declared attributes | click: empty plots |

- `#feature`: Garden (`Garden`), Market (`Market`), Library (`Library`)

## Declared outputs

- `#summary` (span)
- `#map` (div)
- `#legend` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Nine empty decorative plot indices. Clicking empty assigns selected Garden/Market/Library icon; occupied click clears, not replaces with current selection. Summary count used; legend per-category counts. Clear empties all and retains selection. This is local symbolic occupancy, not actual urban planning, engineering, property, infrastructure, location or targeting.

## Edge behavior

Selection change alone does not alter any plot; replace occupied feature with two clicks (clear then fill). Multiple identical features permitted. Clear retains chosen feature. No actual land use, layout calculation, building, map service or export.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
