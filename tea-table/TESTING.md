# Testing Tea Table

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source art decode, overflow and errors. From repo root with existing browser setup:

```sh
node --test tea-table/tests/contract.test.cjs
TEST_ONLY=tea-table node tools/test-components.cjs
```

New static contract checks exact runtime/artwork digests, native IDs/types and fixture structure without browser.

1. named `Place 1: Empty` → `#summary` text `1/8 PLACED`.
2. select `#design` with `Honey` → `#summary` text `1/8 PLACED`.
3. named `Place 1: Turquoise` → `#summary` text `0/8 PLACED`.
4. named `Place 1: Empty` → `#summary` text `1/8 PLACED`.
5. click `#clear` → `#summary` text `0/8 PLACED`.

Generated Place buttons names include position and pattern/Empty; text count independent color. Redraw no explicit focus restore.

New fixture source-derived; actual hosted/browser verification pending. No downloads, real bookings, audio or external actions. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
