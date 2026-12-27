# Lantern Ornaments: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Default5 ORNAMENTS. Set count8 →8 span nodes. Choose Turquoise, same count and all selected decorative palette. Set glow0, count unchanged. Select Honey. No real lighting or event setup.

## Exact native interaction walkthrough

1. Fill `#count` to `8`. Expect `#summary` text = `8 ORNAMENTS`; `#lanterns span` count = `8`.
2. Select `#pattern` to `Turquoise`. Expect `#summary` text = `8 ORNAMENTS`.
3. Fill `#glow` to `0`. Expect `#summary` text = `8 ORNAMENTS`; `#glow` value = `0`.
4. Select `#pattern` to `Honey`. Expect `#summary` text = `8 ORNAMENTS`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Glow blur in CSS px, not brightness/temperature/power. Alternating deterministic first honey. Zero glow still renders ornaments and shadow style, not actual off state. No physical lantern operation, candles, wiring, fabrication, export or event service.

This is a fictional independent town stationery and decorative model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
