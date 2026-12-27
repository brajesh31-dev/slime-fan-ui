# Testing Basket Share

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source art decode, overflow and errors. From repo root with existing browser setup:

```sh
node --test basket-share/tests/contract.test.cjs
TEST_ONLY=basket-share node tools/test-components.cjs
```

New static contract checks exact runtime/artwork digests, native IDs/types and fixture structure without browser.

1. fill `#units` with `1` → `#left` text `1 left over`.
2. fill `#count` with `8` → `#baskets .card:first-child strong` text `Basket 1 · 0`.
3. fill `#units` with `16` → `#left` text `0 left over`.

Labelled ranges, card share and remainder text; dots decorative.

New fixture source-derived; actual hosted/browser verification pending. No downloads, real bookings, audio or external actions. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
