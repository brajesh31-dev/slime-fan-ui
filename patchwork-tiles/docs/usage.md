# Patchwork Tiles: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Default diagonal reflection enabled. Click tile1 on diagonal →1 COLORED. Click tile2 →3 including diagonally reflected tile5. Toggle reflection off, click tile3 →4. Clear0 then Undo4. No real textile design.

## Exact native interaction walkthrough

1. Click `#patchwork button:first-child`. Expect `#summary` text = `1 COLORED`.
2. Click `#patchwork button:nth-child(2)`. Expect `#summary` text = `3 COLORED`.
3. Click `#mirror`. Expect `#summary` text = `3 COLORED`.
4. Click `#patchwork button:nth-child(3)`. Expect `#summary` text = `4 COLORED`.
5. Click `#reset`. Expect `#summary` text = `0 COLORED`.
6. Click `#undo`. Expect `#summary` text = `4 COLORED`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Reflect affects future edits only; no changes on toggle alone. Click same shade records history including no-op. Clear empty also history and retains choice/checkbox. Undo restores array rather than selected inputs. No physical crafting, construction or export.

This is a fictional independent town stationery and decorative model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
