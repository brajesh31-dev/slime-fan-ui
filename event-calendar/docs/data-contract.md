# Event Calendar: actual DOM state and data contract

[Implementation](../event-calendar.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#event` | input; value=Flower exhibition; maxlength=45 | read trimmed fictional label |
| `#day` | select; no declared attributes | read fixed weekday |
| `#add` | button; no declared attributes | click: assign free model day |

- `#day`: Mon (`Mon`), Tue (`Tue`), Wed (`Wed`), Thu (`Thu`), Fri (`Fri`), Sat (`Sat`), Sun (`Sun`)

## Declared outputs

- `#summary` (span)
- `#week` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Fixed seven fictional weekday keys; Add trims nonempty local label, native day selected. Reject if same day already assigned; no duplicate prevention across days. Remove deletes day key. Always renders seven day cards in fixed Mon–Sun order with Free fallback. Summary occupied days. No actual date/time, invitation, scheduling service, alert, calendar or booking.

## Edge behavior

Blank trimmed label silently ignored; one label per fictional weekday, repeat label elsewhere allowed. Failed Add no update. Input remains after success, no date/timezone or external attendance. Removal no undo, reload clears. No export or actual calendar actions.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
