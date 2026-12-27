# Civic Board: native DOM API

[Source](index.html) · [Runtime](civic-board.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#undo` | button; no declared attributes | click: restore previous stage array |
| `#reset` | button; no declared attributes | click: restore fixed initial sample |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#board` (div)
- `#status` (p) role=status

Four fixed fictional task labels with stages0 Planned,1 Underway,2 Finished. Initial2 planned/1 underway/1 finished. Enabled task click snapshots full array and increments stage; Finished native disabled. Undo restores preceding array; Restore exact initial and clears history. Summary finished count. No actual city tasks, public records, personnel assignment or project management.

Raw callback assumes normal enabled stage <2, do not bypass disabled. Undo last move across full array, not currently selected task. Restore deletes history, not clear all. No external assignments or communication.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
