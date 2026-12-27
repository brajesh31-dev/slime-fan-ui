# Town Story: native DOM API

[Source](index.html) · [Runtime](town-story.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#check` | button; no declared attributes | click: compare current local order |
| `#reset` | button; no declared attributes | click: fixed initial sequence/clear verdict |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#story` (div)
- `#status` (p) role=status

Four fixed fictional event labels in initial swapped order, target fixed fictional sequence. Up/Down swaps adjacent rows with native disabled first Up and last Down. Check compares exact goal and writes CORRECT/TRY AGAIN. Moves redraw only; previous verdict not cleared. Reset fixed initial and blank summary. No actual story generation, schedule, event coordination, invitation, booking or opening instructions.

Raw move assumes enabled adjacent index, do not bypass native guard. Completion does not lock edits; Check recalculates only on button. No undo beyond moving back or Reset. Toy sequence only, no timeline, event booking, actual service or export.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
