# Host Supplies

![Existing authorized source illustration](assets/host-supplies.webp)

Compare fictional guesthouse supply quantities with targets and calculate shortfalls.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual model

Fixed requirements Cups8/Napkins12/Trays4 with initial availability4/8/4. Update sets selected count integer0–50; blank coerces0, invalid silently ignored. Missing per category max(0,required-available), surplus never offsets other shortage. No actual inventory or purchases.

Three quantity cards and aggregate missing.

Open [index.html](index.html) or serve authorized source. Deferred [classic script](host-supplies.js) uses native document-wide selectors. No runtime dependencies, custom element, exported API, persistence or network. Reload restores local state.

## Native controls and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#item` | `HTMLSelectElement` |  |
| `#amount` | `HTMLInputElement` | type=number, min=0, max=50 |
| `#update` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#supplies` | `HTMLDivElement` |  |
| `#missing` | `HTMLParagraphElement` |  |

## Distribution and rights

Proposed strict v0.1.0 exact original JS/CSS plus metadata/software license only. Excludes HTML, artwork, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized host markup required; actual publication pending and public npm deferred.

Only after actual verified publication, visibility and authentication:

```sh
npm install @brajesh31-dev/slime-host-supplies@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or separate art. [LICENSE](LICENSE) · [repository README](../README.md). Fictional benign craft and mock point models only.
