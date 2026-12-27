# Testing Market Inventory

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source art decode, overflow and errors. From repo root with existing browser setup:

```sh
node --test market-inventory/tests/contract.test.cjs
TEST_ONLY=market-inventory node tools/test-components.cjs
```

New static contract checks exact runtime/artwork digests, native IDs/types and fixture structure without browser.

1. select `#category` with `Craft` → `#summary` text `3 MATCHES`.
2. select `#sort` with `stock` → `#goods .card:first-child` text `Paper flowers · Craft · 2 available`.
3. fill `#query` with `baskets` → `#summary` text `1 MATCHES`.
4. select `#category` with `Produce` → `#summary` text `0 MATCHES`.

Native search/category/sort labels and text records; no selectable commerce controls.

New fixture source-derived; actual hosted/browser verification pending. No downloads, real bookings, audio or external actions. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
