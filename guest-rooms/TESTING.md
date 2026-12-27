# Testing Guest Rooms

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source art decode, overflow and errors. From repo root with existing browser setup:

```sh
node --test guest-rooms/tests/contract.test.cjs
TEST_ONLY=guest-rooms node tools/test-components.cjs
```

New static contract checks exact runtime/artwork digests, native IDs/types and fixture structure without browser.

1. fill `#guest` with `Sample group` → `#summary` text `3 AVAILABLE`.
2. click `#assign` → `#summary` text `2 AVAILABLE`.
3. click `#assign` → `#status` text `Invalid or duplicate group`.
4. named `Release River` → `#summary` text `3 AVAILABLE`.
5. fill `#people` with `7` → `#summary` text `3 AVAILABLE`.
6. click `#assign` → `#status` text `No suitable fictional room`.

Native group/size controls; generated Release names identify room. Count available rooms not beds/people; card text explicit capacity.

New fixture source-derived; actual hosted/browser verification pending. No downloads, real bookings, audio or external actions. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
