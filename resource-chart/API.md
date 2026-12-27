# Resource Chart: native DOM API

[Source](index.html) · [Runtime](resource-chart.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#garden` | input; type=range; min=0; max=20; value=10 | input: fictional Garden points |
| `#craft` | input; type=range; min=0; max=15; value=8 | input: fictional Craft points |
| `#event` | input; type=range; min=0; max=10; value=5 | input: fictional Event points |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#resources` (div)
- `#progress` (p)
- `#status` (p) role=status

Three native ranges Garden0–20, Craft0–15, Event0–10; fictional model points. Cards have native progress max per category and value; total45 possible, sum n, percentage round(n/45*100). Default10+8+5=23,51% complete. No actual resource use, finance, budget, material, infrastructure, aid allocation, medical or survival guidance.

Percent rounded from aggregate points, not average of three individual percentages. No redistribution or conservation across categories, each bound independent. Empty total zero valid. Fictional counts only, no export.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
