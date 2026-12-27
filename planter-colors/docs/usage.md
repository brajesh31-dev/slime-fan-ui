# Planter Colors: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Activate first default Turquoise,1/6 PLANTED. Select Pink and click second,2. Click occupied first clears,1. Click again inserts Pink,2. Clear →0. No real planter or plants.

## Exact native interaction walkthrough

1. Click `#planters button:first-child`. Expect `#summary` text = `1/6 PLANTED`; `#planters button:first-child` attribute = `Planter 1: Turquoise`.
2. Select `#flower` to `Pink`. Expect `#summary` text = `1/6 PLANTED`.
3. Click `#planters button:nth-child(2)`. Expect `#summary` text = `2/6 PLANTED`.
4. Click `#planters button:first-child`. Expect `#summary` text = `1/6 PLANTED`; `#planters button:first-child` attribute = `Planter 1: Empty`.
5. Click `#planters button:first-child`. Expect `#summary` text = `2/6 PLANTED`; `#planters button:first-child` attribute = `Planter 1: Pink`.
6. Click `#reset`. Expect `#summary` text = `0/6 PLANTED`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Selection change affects future empty placements only, does not repaint occupied. To change color clear then add. No per-color count, undo, storage, horticultural advice or export. Model is decorative.

This is a fictional independent town stationery and decorative model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
