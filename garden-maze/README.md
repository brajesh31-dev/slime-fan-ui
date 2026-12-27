# Garden Maze

![Original fan-inspired decorative folio illustration](assets/garden-maze.webp)

Guide a fictional paper marker through a garden maze, prevent movement into blocked cells and count steps.

[Usage](docs/usage.md) · [Native API](API.md) · [State and data](docs/data-contract.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md) · [Design tokens](docs/design-tokens.md) · [Troubleshooting](docs/troubleshooting.md)

## Implemented model

Fixed 4×4 illustrated paper puzzle, initial token and goal markers, three blocked cells. Four native directional buttons attempt one adjacent tile change; board bounds/blocked cells reject without increasing count. Each accepted move increments steps; summary ARRIVED only token equals local goal. Buttons remain enabled even at boundary/goal. Restart returns initial position and zero. This is abstract paper game, not actual navigation, targeting, geography, facility movement or planning.

## Worked interaction

From fresh board, Up at boundary is ignored (0 steps). Down once advances one toy step; Right into blocked toy square ignored, count1. Restart returns0 and IN PROGRESS. No completion route or real navigation instructions.

## Integration and rights

Serve the [standalone page](index.html) with the exact [script](garden-maze.js), [stylesheet](garden-maze.css) and its source illustration path. This is a fictional independent town stationery and decorative model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. MIT is for original code only ([LICENSE](LICENSE)). Source version and reserved package identity: `@brajesh31-dev/slime-garden-maze@0.1.0`. The verified GitHub code-only v0.1.0 edition preserves original JS/CSS; the illustrated HTML, artwork, neutral SVG and source documentation/examples are excluded. New type-only selector documentation is not automatically shipped. Public npm submission remains deferred; public GitHub version verified.

## Verification

[Native contract](contracts/component.json), [type-only selectors](types/component.d.ts), [source-derived scenario](tests/fixtures/scenario.json) and [static test](tests/contract.test.cjs) accompany the original runtime. Static syntax and contract checks are not proof of browser behavior, contrast, accessibility or deployed status. The fixture describes expected actual native actions; browser installation/interaction checks are independent. No original source, artwork or export changed.

### Versioned release download

[Download the exact original-code archive](https://github.com/brajesh31-dev/slime-fan-ui/releases/download/garden-maze-v0.1.0/brajesh31-dev-slime-garden-maze-0.1.0.tgz). Verify its SHA-256 against the [verified inventory](../docs/STAGING-GITHUB.md), then install the local archive with scripts disabled. GitHub Packages registry installation may require authentication; release downloads are a separate public route. Public npm remains unsubmitted.
