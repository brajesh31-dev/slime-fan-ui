# Testing Crate Stack

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source art decode, overflow and errors. From repo root with existing browser setup:

```sh
node --test crate-stack/tests/contract.test.cjs
TEST_ONLY=crate-stack node tools/test-components.cjs
```

New static contract checks exact runtime/artwork digests, native IDs/types and fixture structure without browser.

1. fill `#goods` with `80` → `#result` text `10 crates · 0 spare`.
2. fill `#capacity` with `2` → `#result` text `40 crates · 0 spare`.
3. fill `#goods` with `3` → `#result` text `2 crates · 1 spare`.

Native ranges and text count/spare; visual limited preview not proof of all crates.

New fixture source-derived; actual hosted/browser verification pending. No downloads, real bookings, audio or external actions. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
