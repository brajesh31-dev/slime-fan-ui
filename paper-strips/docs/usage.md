# Paper Strips: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Default60/12 →5 strips ·0 left. Change strip to20 →3 and0. Set sheet25 →1 strip and5 remainder. Set strip30 with sheet25 →0 strips and25 left. Interpret counts as abstract arithmetic, no physical material procedure.

## Exact native interaction walkthrough

1. Fill `#strip` to `20`. Expect `#result` text = `3 strips · 0 left`.
2. Fill `#sheet` to `25`. Expect `#result` text = `1 strips · 5 left`; `#strips .left` count = `1`.
3. Fill `#strip` to `30`. Expect `#result` text = `0 strips · 25 left`; `#strips span` count = `1`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Remainder not counted as whole strip. When strip selected larger than sheet, zero whole spans and one remainder span. CSS percent widths are model display, actual pixel dimensions may differ due borders/wrap. No physical measurement, cutting instructions or export.

This is a fictional independent town stationery and decorative model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
