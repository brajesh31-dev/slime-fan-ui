# Town Story: actual DOM state and data contract

[Implementation](../town-story.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#check` | button; no declared attributes | click: compare current local order |
| `#reset` | button; no declared attributes | click: fixed initial sequence/clear verdict |

No native select options.

## Declared outputs

- `#summary` (span)
- `#story` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Four fixed fictional event labels in initial swapped order, target fixed fictional sequence. Up/Down swaps adjacent rows with native disabled first Up and last Down. Check compares exact goal and writes CORRECT/TRY AGAIN. Moves redraw only; previous verdict not cleared. Reset fixed initial and blank summary. No actual story generation, schedule, event coordination, invitation, booking or opening instructions.

## Edge behavior

Raw move assumes enabled adjacent index, do not bypass native guard. Completion does not lock edits; Check recalculates only on button. No undo beyond moving back or Reset. Toy sequence only, no timeline, event booking, actual service or export.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
