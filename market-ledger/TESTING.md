# Testing Market Ledger

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source art decode, overflow and errors. From repo root with existing browser setup:

```sh
node --test market-ledger/tests/contract.test.cjs
TEST_ONLY=market-ledger node tools/test-components.cjs
```

New static contract checks exact runtime/artwork digests, native IDs/types and fixture structure without browser.

1. click `#add` → `#balance` text `68 points left`.
2. fill `#points` with `80` → `#balance` text `68 points left`.
3. click `#add` → `#status` text `Invalid item or insufficient points`.
4. click `#undo` → `#balance` text `80 points left`.

Native supply/points labels and text budget balance; Undo disabled empty. Read point balance separately from status.

New fixture source-derived; actual hosted/browser verification pending. No downloads, real bookings, audio or external actions. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
