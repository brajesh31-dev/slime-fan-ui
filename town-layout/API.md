# Town Layout: native DOM API

[Source](index.html) · [Runtime](town-layout.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#feature` | select; no declared attributes | read selected toy feature on empty plot click |
| `#reset` | button; no declared attributes | click: empty plots |

- `#feature`: Garden (`Garden`), Market (`Market`), Library (`Library`)

Declared output nodes:

- `#summary` (span)
- `#map` (div)
- `#legend` (div)
- `#status` (p) role=status

Nine empty decorative plot indices. Clicking empty assigns selected Garden/Market/Library icon; occupied click clears, not replaces with current selection. Summary count used; legend per-category counts. Clear empties all and retains selection. This is local symbolic occupancy, not actual urban planning, engineering, property, infrastructure, location or targeting.

Selection change alone does not alter any plot; replace occupied feature with two clicks (clear then fill). Multiple identical features permitted. Clear retains chosen feature. No actual land use, layout calculation, building, map service or export.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
