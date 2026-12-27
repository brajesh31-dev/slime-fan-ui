# Fruit Pairs: actual DOM state and data contract

[Implementation](../fruit-pairs.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#hide` | button; no declared attributes | click: clear temporary shown indices |
| `#reset` | button; no declared attributes | click: clear matched and temporary arrays |

No native select options.

## Declared outputs

- `#summary` (span)
- `#pairs` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Eight fixed decorative fruit glyphs arranged four matching pairs. First click reveals one and disables that card; second matches →both retained in done and temporary shown cleared, or mismatch →both shown and all cards disabled until Hide unmatched. Hide also can clear single reveal. Reset same deck and clears arrays. No actual food, health, memory assessment or purchases.

## Edge behavior

Raw callback assumes native disabled guard, do not programmatically enable. Correct pairs permanent until Restart. Wrong pair not auto-hidden. No random shuffle, attempts count, timer, actual score record or export.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
