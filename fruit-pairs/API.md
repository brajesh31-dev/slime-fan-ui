# Fruit Pairs: native DOM API

[Source](index.html) · [Runtime](fruit-pairs.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#hide` | button; no declared attributes | click: clear temporary shown indices |
| `#reset` | button; no declared attributes | click: clear matched and temporary arrays |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#pairs` (div)
- `#status` (p) role=status

Eight fixed decorative fruit glyphs arranged four matching pairs. First click reveals one and disables that card; second matches →both retained in done and temporary shown cleared, or mismatch →both shown and all cards disabled until Hide unmatched. Hide also can clear single reveal. Reset same deck and clears arrays. No actual food, health, memory assessment or purchases.

Raw callback assumes native disabled guard, do not programmatically enable. Correct pairs permanent until Restart. Wrong pair not auto-hidden. No random shuffle, attempts count, timer, actual score record or export.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
