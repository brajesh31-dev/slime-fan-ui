# Testing Welcome Letter

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source art decode, overflow and errors. From repo root with existing browser setup:

```sh
node --test welcome-letter/tests/contract.test.cjs
TEST_ONLY=welcome-letter node tools/test-components.cjs
```

New static contract checks exact runtime/artwork digests, native IDs/types and fixture structure without browser.

1. fill `#guest` with `Sample visitor` → `#to` text `Dear Sample visitor,`.
2. fill `#body` with `Sample welcome note.` → `#copy` text `Sample welcome note.`.
3. fill `#host` with `Sample host` → `#from` text `From Sample host`.

Native labels and literal preview; Download local only, no send action. Use neutral invented inputs, no fixed franchise strings in new docs.

New fixture source-derived; actual hosted/browser verification pending. No downloads, real bookings, audio or external actions. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
