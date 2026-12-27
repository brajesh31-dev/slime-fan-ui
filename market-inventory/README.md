# Market Inventory

![Existing authorized source illustration](assets/market-inventory.webp)

Search and filter fictional market goods, sort by stock quantity and show matching items.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual model

Five fixed invented goods, category filter and lowercase untrimmed title search combine; sort name locale or ascending stock. No editing, purchasing or actual inventory. Fixed list includes decorative food-label names only, no dietary guidance.

Mock goods rows with category and stock label.

Open [index.html](index.html) or serve authorized source. Deferred [classic script](market-inventory.js) uses native document-wide selectors. No runtime dependencies, custom element, exported API, persistence or network. Reload restores local state.

## Native controls and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#query` | `HTMLInputElement` | type=search |
| `#category` | `HTMLSelectElement` |  |
| `#sort` | `HTMLSelectElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#goods` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

## Distribution and rights

Verified GitHub strict v0.1.0 exact original JS/CSS plus metadata/software license only. Excludes HTML, artwork, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized host markup required; GitHub version and named prerelease separately verified; public npm deferred.

With appropriate GitHub Packages authentication:

```sh
npm install @brajesh31-dev/slime-market-inventory@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or separate art. [LICENSE](LICENSE) · [repository README](../README.md). Fictional benign craft and mock point models only.

### Versioned release download

[Download the exact original-code archive](https://github.com/brajesh31-dev/slime-fan-ui/releases/download/market-inventory-v0.1.0/brajesh31-dev-slime-market-inventory-0.1.0.tgz). Verify its SHA-256 against the [verified inventory](../docs/STAGING-GITHUB.md), then install the local archive with scripts disabled. GitHub Packages registry installation may require authentication; release downloads are a separate public route. Public npm remains unsubmitted.
