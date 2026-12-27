# Town Story: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Check fresh order gives TRY AGAIN. Move second row Up and fourth row Up, Check CORRECT. Move first row Down; previous CORRECT remains until Check then TRY AGAIN. Restore story clears verdict. No real event.

## Exact native interaction walkthrough

1. Click `#check`. Expect `#summary` text = `TRY AGAIN`.
2. Click `#story .card:nth-child(2) button:first-of-type`. Expect `#summary` text = `TRY AGAIN`.
3. Click `#story .card:nth-child(4) button:first-of-type`. Expect `#summary` text = `TRY AGAIN`.
4. Click `#check`. Expect `#summary` text = `CORRECT`.
5. Click `#story .card:first-child button:nth-of-type(2)`. Expect `#summary` text = `CORRECT`.
6. Click `#check`. Expect `#summary` text = `TRY AGAIN`.
7. Click `#reset`. Expect `#summary` text = ``; `#story .card:first-child button:first-of-type` disabled = `True`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Raw move assumes enabled adjacent index, do not bypass native guard. Completion does not lock edits; Check recalculates only on button. No undo beyond moving back or Reset. Toy sequence only, no timeline, event booking, actual service or export.

This is a fictional independent town stationery and decorative model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
