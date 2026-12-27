# Testing Market Day

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source art decode, overflow and errors. From repo root with existing browser setup:

```sh
node --test market-day/tests/contract.test.cjs
TEST_ONLY=market-day node tools/test-components.cjs
```

New static contract checks exact runtime/artwork digests, native IDs/types and fixture structure without browser.

1. fill `#b` with `60` → `#overlap` text `0 min overlap`.
2. fill `#b` with `15` → `#overlap` text `30 min overlap`.
3. fill `#bd` with `15` → `#overlap` text `15 min overlap`.

Native labeled ranges and textual overlap independent visual bars.

New fixture source-derived; actual hosted/browser verification pending. No downloads, real bookings, audio or external actions. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
