# Civic Board: actual DOM state and data contract

[Implementation](../civic-board.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#undo` | button; no declared attributes | click: restore previous stage array |
| `#reset` | button; no declared attributes | click: restore fixed initial sample |

No native select options.

## Declared outputs

- `#summary` (span)
- `#board` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Four fixed fictional task labels with stages0 Planned,1 Underway,2 Finished. Initial2 planned/1 underway/1 finished. Enabled task click snapshots full array and increments stage; Finished native disabled. Undo restores preceding array; Restore exact initial and clears history. Summary finished count. No actual city tasks, public records, personnel assignment or project management.

## Edge behavior

Raw callback assumes normal enabled stage <2, do not bypass disabled. Undo last move across full array, not currently selected task. Restore deletes history, not clear all. No external assignments or communication.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
