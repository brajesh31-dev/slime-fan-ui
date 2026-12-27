# Paper Strips

![Original fan-inspired decorative folio illustration](assets/paper-strips.webp)

Calculate how many equal decorative paper strips fit into a virtual sheet and view the remainder.

[Usage](docs/usage.md) · [Native API](API.md) · [State and data](docs/data-contract.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md) · [Design tokens](docs/design-tokens.md) · [Troubleshooting](docs/troubleshooting.md)

## Implemented model

Two native sliders refer to abstract symbolic sheet value and strip value. Local toy whole quotient floor(s/w) and remainder s mod w. Render one labelled span per whole part and optional remainder span; CSS percent widths represent model only. No actual cutting/fabrication, material sizing, engineering or physical paper advice.

## Worked interaction

Default60/12 →5 strips ·0 left. Change strip to20 →3 and0. Set sheet25 →1 strip and5 remainder. Set strip30 with sheet25 →0 strips and25 left. Interpret counts as abstract arithmetic, no physical material procedure.

## Integration and rights

Serve the [standalone page](index.html) with the exact [script](paper-strips.js), [stylesheet](paper-strips.css) and its source illustration path. This is a fictional independent town stationery and decorative model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. MIT is for original code only ([LICENSE](LICENSE)). Source version and reserved package identity: `@brajesh31-dev/slime-paper-strips@0.1.0`. The verified GitHub code-only v0.1.0 edition preserves original JS/CSS; the illustrated HTML, artwork, neutral SVG and source documentation/examples are excluded. New type-only selector documentation is not automatically shipped. Public npm submission remains deferred; public GitHub version verified.

## Verification

[Native contract](contracts/component.json), [type-only selectors](types/component.d.ts), [source-derived scenario](tests/fixtures/scenario.json) and [static test](tests/contract.test.cjs) accompany the original runtime. Static syntax and contract checks are not proof of browser behavior, contrast, accessibility or deployed status. The fixture describes expected actual native actions; browser installation/interaction checks are independent. No original source, artwork or export changed.

### Versioned release download

[Download the exact original-code archive](https://github.com/brajesh31-dev/slime-fan-ui/releases/download/paper-strips-v0.1.0/brajesh31-dev-slime-paper-strips-0.1.0.tgz). Verify its SHA-256 against the [verified inventory](../docs/STAGING-GITHUB.md), then install the local archive with scripts disabled. GitHub Packages registry installation may require authentication; release downloads are a separate public route. Public npm remains unsubmitted.
