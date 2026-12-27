# Resource Chart

![Original fan-inspired decorative folio illustration](assets/resource-chart.webp)

Track fictional resource points across garden, craft and public-event goals; calculate the weighted total completion.

[Usage](docs/usage.md) · [Native API](API.md) · [State and data](docs/data-contract.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md) · [Design tokens](docs/design-tokens.md) · [Troubleshooting](docs/troubleshooting.md)

## Implemented model

Three native ranges Garden0–20, Craft0–15, Event0–10; fictional model points. Cards have native progress max per category and value; total45 possible, sum n, percentage round(n/45*100). Default10+8+5=23,51% complete. No actual resource use, finance, budget, material, infrastructure, aid allocation, medical or survival guidance.

## Worked interaction

Set first slider20:33/45 and73% complete. Set remaining to zero:20/45 and44%. Set all max:45/45 100%. No actual resources or planning.

## Integration and rights

Serve the [standalone page](index.html) with the exact [script](resource-chart.js), [stylesheet](resource-chart.css) and its source illustration path. This is a fictional independent town stationery and decorative model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. MIT is for original code only ([LICENSE](LICENSE)). Source version and reserved package identity: `@brajesh31-dev/slime-resource-chart@0.1.0`. The verified GitHub code-only v0.1.0 edition preserves original JS/CSS; the illustrated HTML, artwork, neutral SVG and source documentation/examples are excluded. New type-only selector documentation is not automatically shipped. Public npm submission remains deferred; public GitHub version verified.

## Verification

[Native contract](contracts/component.json), [type-only selectors](types/component.d.ts), [source-derived scenario](tests/fixtures/scenario.json) and [static test](tests/contract.test.cjs) accompany the original runtime. Static syntax and contract checks are not proof of browser behavior, contrast, accessibility or deployed status. The fixture describes expected actual native actions; browser installation/interaction checks are independent. No original source, artwork or export changed.

### Versioned release download

[Download the exact original-code archive](https://github.com/brajesh31-dev/slime-fan-ui/releases/download/resource-chart-v0.1.0/brajesh31-dev-slime-resource-chart-0.1.0.tgz). Verify its SHA-256 against the [verified inventory](../docs/STAGING-GITHUB.md), then install the local archive with scripts disabled. GitHub Packages registry installation may require authentication; release downloads are a separate public route. Public npm remains unsubmitted.
