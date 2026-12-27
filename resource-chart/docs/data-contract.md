# Resource Chart: actual DOM state and data contract

[Implementation](../resource-chart.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#garden` | input; type=range; min=0; max=20; value=10 | input: fictional Garden points |
| `#craft` | input; type=range; min=0; max=15; value=8 | input: fictional Craft points |
| `#event` | input; type=range; min=0; max=10; value=5 | input: fictional Event points |

No native select options.

## Declared outputs

- `#summary` (span)
- `#resources` (div)
- `#progress` (p)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Three native ranges Garden0–20, Craft0–15, Event0–10; fictional model points. Cards have native progress max per category and value; total45 possible, sum n, percentage round(n/45*100). Default10+8+5=23,51% complete. No actual resource use, finance, budget, material, infrastructure, aid allocation, medical or survival guidance.

## Edge behavior

Percent rounded from aggregate points, not average of three individual percentages. No redistribution or conservation across categories, each bound independent. Empty total zero valid. Fictional counts only, no export.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
