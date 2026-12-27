# Paper Strips: native DOM API

[Source](index.html) · [Runtime](paper-strips.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#sheet` | input; type=range; min=20; max=100; value=60 | input: toy total amount |
| `#strip` | input; type=range; min=5; max=30; value=12 | input: positive toy divisor |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#strips` (div)
- `#result` (p)
- `#status` (p) role=status

Two native sliders refer to abstract symbolic sheet value and strip value. Local toy whole quotient floor(s/w) and remainder s mod w. Render one labelled span per whole part and optional remainder span; CSS percent widths represent model only. No actual cutting/fabrication, material sizing, engineering or physical paper advice.

Remainder not counted as whole strip. When strip selected larger than sheet, zero whole spans and one remainder span. CSS percent widths are model display, actual pixel dimensions may differ due borders/wrap. No physical measurement, cutting instructions or export.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
