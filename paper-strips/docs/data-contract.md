# Paper Strips: actual DOM state and data contract

[Implementation](../paper-strips.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#sheet` | input; type=range; min=20; max=100; value=60 | input: toy total amount |
| `#strip` | input; type=range; min=5; max=30; value=12 | input: positive toy divisor |

No native select options.

## Declared outputs

- `#summary` (span)
- `#strips` (div)
- `#result` (p)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Two native sliders refer to abstract symbolic sheet value and strip value. Local toy whole quotient floor(s/w) and remainder s mod w. Render one labelled span per whole part and optional remainder span; CSS percent widths represent model only. No actual cutting/fabrication, material sizing, engineering or physical paper advice.

## Edge behavior

Remainder not counted as whole strip. When strip selected larger than sheet, zero whole spans and one remainder span. CSS percent widths are model display, actual pixel dimensions may differ due borders/wrap. No physical measurement, cutting instructions or export.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
