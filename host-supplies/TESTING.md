# Testing Host Supplies

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source art decode, overflow and errors. From repo root with existing browser setup:

```sh
node --test host-supplies/tests/contract.test.cjs
TEST_ONLY=host-supplies node tools/test-components.cjs
```

New static contract checks exact runtime/artwork digests, native IDs/types and fixture structure without browser.

1. fill `#amount` with `8` → `#missing` text `8 missing`.
2. click `#update` → `#missing` text `4 missing`.
3. fill `#amount` with `` → `#missing` text `4 missing`.
4. click `#update` → `#missing` text `12 missing`.
5. fill `#amount` with `51` → `#missing` text `12 missing`.
6. click `#update` → `#missing` text `12 missing`.

Native supply/amount labels, text per-category missing and total; no status for invalid, compare observable count.

New fixture source-derived; actual hosted/browser verification pending. No downloads, real bookings, audio or external actions. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
