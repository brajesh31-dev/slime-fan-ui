# Garden Paths: native DOM API

[Source](index.html) · [Runtime](garden-paths.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#route` | select; no declared attributes | change: choose preset fictional drawing |

- `#route`: Market to garden (`direct`), Via fountain (`fountain`), Via orchard (`orchard`)

Declared output nodes:

- `#summary` (span)
- `#path-map` (svg)
- `#distance` (p)
- `#status` (p) role=status

Three fixed decorative selections over four invented labels, not computed navigation. Render chosen preset line list, static nodes and labels; textual distance is rounded accumulated toy local length in fictional paces. Default direct one line, other choices two. These labels and values do not represent actual geographic places, target location, distances, travel, route decisions or safety.

Fixed preset choice only, no searching, arbitrary start/end or computed optimization. Rounded local drawing units cannot translate to geography. No travel, routing advice, map service, actual navigation, export or targeting.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
