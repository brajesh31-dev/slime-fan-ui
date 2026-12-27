# Resource Chart: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Set first slider20:33/45 and73% complete. Set remaining to zero:20/45 and44%. Set all max:45/45 100%. No actual resources or planning.

## Exact native interaction walkthrough

1. Fill `#garden` to `20`. Expect `#summary` text = `33/45 POINTS`; `#progress` text = `73% complete`.
2. Fill `#craft` to `0`. Expect `#summary` text = `25/45 POINTS`.
3. Fill `#event` to `0`. Expect `#summary` text = `20/45 POINTS`; `#progress` text = `44% complete`.
4. Fill `#craft` to `15`. Expect `#summary` text = `35/45 POINTS`.
5. Fill `#event` to `10`. Expect `#summary` text = `45/45 POINTS`; `#progress` text = `100% complete`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Percent rounded from aggregate points, not average of three individual percentages. No redistribution or conservation across categories, each bound independent. Empty total zero valid. Fictional counts only, no export.

This is a fictional independent town stationery and decorative model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
