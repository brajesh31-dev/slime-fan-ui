# Event Calendar

![Original fan-inspired decorative folio illustration](assets/event-calendar.webp)

Place fictional town events into a seven-day schedule, reject busy dates and remove events.

[Usage](docs/usage.md) · [Native API](API.md) · [State and data](docs/data-contract.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md) · [Design tokens](docs/design-tokens.md) · [Troubleshooting](docs/troubleshooting.md)

## Implemented model

Fixed seven fictional weekday keys; Add trims nonempty local label, native day selected. Reject if same day already assigned; no duplicate prevention across days. Remove deletes day key. Always renders seven day cards in fixed Mon–Sun order with Free fallback. Summary occupied days. No actual date/time, invitation, scheduling service, alert, calendar or booking.

## Worked interaction

Enter Paper note on default Mon; schedule gives1/7. Click again same day rejected, status Day already scheduled. Choose Tue and Add same note →2/7. Remove Mon →1. No actual event or communication.

## Integration and rights

Serve the [standalone page](index.html) with the exact [script](event-calendar.js), [stylesheet](event-calendar.css) and its source illustration path. This is a fictional independent town stationery and decorative model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. MIT is for original code only ([LICENSE](LICENSE)). Source version and reserved package identity: `@brajesh31-dev/slime-event-calendar@0.1.0`. The verified GitHub code-only v0.1.0 edition preserves original JS/CSS; the illustrated HTML, artwork, neutral SVG and source documentation/examples are excluded. New type-only selector documentation is not automatically shipped. Public npm submission remains deferred; public GitHub version verified.

## Verification

[Native contract](contracts/component.json), [type-only selectors](types/component.d.ts), [source-derived scenario](tests/fixtures/scenario.json) and [static test](tests/contract.test.cjs) accompany the original runtime. Static syntax and contract checks are not proof of browser behavior, contrast, accessibility or deployed status. The fixture describes expected actual native actions; browser installation/interaction checks are independent. No original source, artwork or export changed.

### Versioned release download

[Download the exact original-code archive](https://github.com/brajesh31-dev/slime-fan-ui/releases/download/event-calendar-v0.1.0/brajesh31-dev-slime-event-calendar-0.1.0.tgz). Verify its SHA-256 against the [verified inventory](../docs/STAGING-GITHUB.md), then install the local archive with scripts disabled. GitHub Packages registry installation may require authentication; release downloads are a separate public route. Public npm remains unsubmitted.
