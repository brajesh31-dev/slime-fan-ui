# Lantern Ornaments: actual DOM state and data contract

[Implementation](../lantern-ornaments.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#count` | input; type=range; min=3; max=10; value=5 | input: decorative span count |
| `#glow` | input; type=range; min=0; max=20; value=8 | input: CSS shadow blur |
| `#pattern` | select; no declared attributes | input: fixed decorative palette |

- `#pattern`: Alternating (`Alternating`), Turquoise (`Turquoise`), Honey (`Honey`)

## Declared outputs

- `#summary` (span)
- `#lanterns` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Native count3–10, glow0–20 and three decorative palettes. Creates n static span ornaments with selected CSS background color and inline boxShadow pixel blur; alternating chooses honey first then turquoise on odd indices. Summary ornament count. Glow is CSS blur not actual light output, equipment, electrical setting, thermal or physical construction instruction.

## Edge behavior

Glow blur in CSS px, not brightness/temperature/power. Alternating deterministic first honey. Zero glow still renders ornaments and shadow style, not actual off state. No physical lantern operation, candles, wiring, fabrication, export or event service.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
