# Event Calendar: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Enter Paper note on default Mon; schedule gives1/7. Click again same day rejected, status Day already scheduled. Choose Tue and Add same note →2/7. Remove Mon →1. No actual event or communication.

## Exact native interaction walkthrough

1. Fill `#event` to `Paper note`. Expect `#summary` text = `0/7 DAYS`.
2. Click `#add`. Expect `#summary` text = `1/7 DAYS`; `#week .card:first-child strong` text = `Mon · Paper note`.
3. Click `#add`. Expect `#summary` text = `1/7 DAYS`; `#status` text = `Day already scheduled`.
4. Select `#day` to `Tue`. Expect `#summary` text = `1/7 DAYS`.
5. Click `#add`. Expect `#summary` text = `2/7 DAYS`; `#status` text = `Day already scheduled`.
6. Click `#week .card:first-child button`. Expect `#summary` text = `1/7 DAYS`; `#week .card:first-child strong` text = `Mon · Free`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Blank trimmed label silently ignored; one label per fictional weekday, repeat label elsewhere allowed. Failed Add no update. Input remains after success, no date/timezone or external attendance. Removal no undo, reload clears. No export or actual calendar actions.

This is a fictional independent town stationery and decorative model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
