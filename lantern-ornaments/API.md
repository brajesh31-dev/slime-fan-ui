# Lantern Ornaments: native DOM API

[Source](index.html) · [Runtime](lantern-ornaments.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#count` | input; type=range; min=3; max=10; value=5 | input: decorative span count |
| `#glow` | input; type=range; min=0; max=20; value=8 | input: CSS shadow blur |
| `#pattern` | select; no declared attributes | input: fixed decorative palette |

- `#pattern`: Alternating (`Alternating`), Turquoise (`Turquoise`), Honey (`Honey`)

Declared output nodes:

- `#summary` (span)
- `#lanterns` (div)
- `#status` (p) role=status

Native count3–10, glow0–20 and three decorative palettes. Creates n static span ornaments with selected CSS background color and inline boxShadow pixel blur; alternating chooses honey first then turquoise on odd indices. Summary ornament count. Glow is CSS blur not actual light output, equipment, electrical setting, thermal or physical construction instruction.

Glow blur in CSS px, not brightness/temperature/power. Alternating deterministic first honey. Zero glow still renders ornaments and shadow style, not actual off state. No physical lantern operation, candles, wiring, fabrication, export or event service.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
