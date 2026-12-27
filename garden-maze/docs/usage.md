# Garden Maze: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

From fresh board, Up at boundary is ignored (0 steps). Down once advances one toy step; Right into blocked toy square ignored, count1. Restart returns0 and IN PROGRESS. No completion route or real navigation instructions.

## Exact native interaction walkthrough

1. Click `#up`. Expect `#moves` text = `0 steps`.
2. Click `#down`. Expect `#moves` text = `1 steps`; `#summary` text = `IN PROGRESS`.
3. Click `#right`. Expect `#moves` text = `1 steps`.
4. Click `#reset`. Expect `#moves` text = `0 steps`; `#summary` text = `IN PROGRESS`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Invalid attempts do not redraw or increment. Arrived state not locked and can be changed by later valid motion. Restart fixed board, no shuffle/history. No real maps, obstacles, directions, physical path, safety or export. Abstract local grid only.

This is a fictional independent town stationery and decorative model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
