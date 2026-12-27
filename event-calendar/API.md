# Event Calendar: native DOM API

[Source](index.html) · [Runtime](event-calendar.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#event` | input; value=Flower exhibition; maxlength=45 | read trimmed fictional label |
| `#day` | select; no declared attributes | read fixed weekday |
| `#add` | button; no declared attributes | click: assign free model day |

- `#day`: Mon (`Mon`), Tue (`Tue`), Wed (`Wed`), Thu (`Thu`), Fri (`Fri`), Sat (`Sat`), Sun (`Sun`)

Declared output nodes:

- `#summary` (span)
- `#week` (div)
- `#status` (p) role=status

Fixed seven fictional weekday keys; Add trims nonempty local label, native day selected. Reject if same day already assigned; no duplicate prevention across days. Remove deletes day key. Always renders seven day cards in fixed Mon–Sun order with Free fallback. Summary occupied days. No actual date/time, invitation, scheduling service, alert, calendar or booking.

Blank trimmed label silently ignored; one label per fictional weekday, repeat label elsewhere allowed. Failed Add no update. Input remains after success, no date/timezone or external attendance. Removal no undo, reload clears. No export or actual calendar actions.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
