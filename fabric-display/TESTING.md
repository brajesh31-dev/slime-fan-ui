# Testing Fabric Display

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source art decode, overflow and errors. From repo root with existing browser setup:

```sh
node --test fabric-display/tests/contract.test.cjs
TEST_ONLY=fabric-display node tools/test-components.cjs
```

New static contract checks exact runtime/artwork digests, native IDs/types and fixture structure without browser.

1. fill `#width` with `25` → `#summary` text `25 PX STRIPES`.
2. select `#direction` with `45` → `#summary` text `25 PX STRIPES`.
3. select `#color` with `#c99354` → `#summary` text `25 PX STRIPES`.

Native range/selects; width text, color and direction control values separate.

New fixture source-derived; actual hosted/browser verification pending. No downloads, real bookings, audio or external actions. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
