# Town Layout: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Default Garden, activate plot1 →1/9 used and one Garden. Select Market and activate plot2 →2 used. Click occupied plot1 →clears it. Activate again →Market; legend now two Market. Clear returns all0. No real town plan.

## Exact native interaction walkthrough

1. Click `#map button:first-child`. Expect `#summary` text = `1/9 USED`; `#legend` text = `Garden: 1 · Market: 0 · Library: 0`.
2. Select `#feature` to `Market`. Expect `#summary` text = `1/9 USED`.
3. Click `#map button:nth-child(2)`. Expect `#summary` text = `2/9 USED`.
4. Click `#map button:first-child`. Expect `#summary` text = `1/9 USED`; `#map button:first-child` attribute = `false`.
5. Click `#map button:first-child`. Expect `#legend` text = `Garden: 0 · Market: 2 · Library: 0`.
6. Click `#reset`. Expect `#summary` text = `0/9 USED`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Selection change alone does not alter any plot; replace occupied feature with two clicks (clear then fill). Multiple identical features permitted. Clear retains chosen feature. No actual land use, layout calculation, building, map service or export.

This is a fictional independent town stationery and decorative model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
