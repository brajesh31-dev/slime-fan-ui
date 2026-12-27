# Testing Market Stalls

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source art decode, overflow and errors. From repo root with existing browser setup:

```sh
node --test market-stalls/tests/contract.test.cjs
TEST_ONLY=market-stalls node tools/test-components.cjs
```

New static contract checks exact runtime/artwork digests, native IDs/types and fixture structure without browser.

1. click `#stalls .session:first-child .booths button:first-child` → `#summary` text `1/6 BOOKED`.
2. click `#stalls .session:first-child .booths button:nth-child(2)` → `#status` text `Vendor already booked in this session`.
3. click `#stalls .session:nth-child(2) .booths button:first-child` → `#summary` text `2/6 BOOKED`.
4. click `#clear` → `#summary` text `0/6 BOOKED`.
5. click `#undo` → `#summary` text `2/6 BOOKED`.

Generated vendor buttons aria-pressed and named slots; focus restored on valid selection/placement. Neutral positional fixture verifies summary/status without repeating names.

New fixture source-derived; actual hosted/browser verification pending. No downloads, real bookings, audio or external actions. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
