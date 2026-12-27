# Testing Seating Cards

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source art decode, overflow and errors. From repo root with existing browser setup:

```sh
node --test seating-cards/tests/contract.test.cjs
TEST_ONLY=seating-cards node tools/test-components.cjs
```

New static contract checks exact runtime/artwork digests, native IDs/types and fixture structure without browser.

1. click `#seats button:first-child` → `#summary` text `1/6 SEATED`.
2. click `#seats button:nth-child(2)` → `#status` text `Guest already seated`.
3. click `#seats button:first-child` → `#summary` text `0/6 SEATED`.
4. click `#seats button:nth-child(2)` → `#summary` text `1/6 SEATED`.
5. click `#reset` → `#summary` text `0/6 SEATED`.

Generated native buttons label index/current value and aria-pressed, redraw no focus restore. Fixture uses ordinal positions/summary only, never repeats host names.

New fixture source-derived; actual hosted/browser verification pending. No downloads, real bookings, audio or external actions. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
