# Testing Napkin Pattern

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source art decode, overflow and errors. From repo root with existing browser setup:

```sh
node --test napkin-pattern/tests/contract.test.cjs
TEST_ONLY=napkin-pattern node tools/test-components.cjs
```

New static contract checks exact runtime/artwork digests, native IDs/types and fixture structure without browser.

1. fill `#rows` with `6` → `#summary` text `24 MOTIFS`.
2. select `#motif` with `◆` → `#summary` text `24 MOTIFS`.
3. fill `#cols` with `2` → `#summary` text `12 MOTIFS`.

Native ranges/select and text count independent of decorative glyph/color.

New fixture source-derived; actual hosted/browser verification pending. No downloads, real bookings, audio or external actions. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
