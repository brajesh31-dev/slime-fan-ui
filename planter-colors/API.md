# Planter Colors: native DOM API

[Source](index.html) · [Runtime](planter-colors.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#flower` | select; no declared attributes | read selected decorative shade on empty click |
| `#reset` | button; no declared attributes | click: empty planters |

- `#flower`: Turquoise (`Turquoise`), Pink (`Pink`), Golden (`Golden`)

Declared output nodes:

- `#summary` (span)
- `#planters` (div)
- `#status` (p) role=status

Six initially empty local cells. Selected Turquoise/Pink/Golden label determines illustrative flower when empty clicked; occupied click clears it. Summary count nonempty. Clear empties all and keeps selection. No actual plants, cultivation, chemicals, planting procedure, property or physical garden planning.

Selection change affects future empty placements only, does not repaint occupied. To change color clear then add. No per-color count, undo, storage, horticultural advice or export. Model is decorative.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
