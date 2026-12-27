# Market Ledger

![Existing authorized source illustration](assets/market-ledger.webp)

Record fictional market supply purchases against 80 points, prevent overspending and undo entries.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual model

Fixed invented 80-point budget, Add trims nonempty supply and integer points1–remaining, duplicate names allowed. Rejection leaves entries unchanged; previous status can remain after valid action. Undo pops latest entry. No currency, real purchasing or payments.

Text ledger rows and remaining mock points.

Open [index.html](index.html) or serve authorized source. Deferred [classic script](market-ledger.js) uses native document-wide selectors. No runtime dependencies, custom element, exported API, persistence or network. Reload restores local state.

## Native controls and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#item` | `HTMLInputElement` | maxlength=40 |
| `#points` | `HTMLInputElement` | type=number, min=1, max=80 |
| `#add` | `HTMLButtonElement` |  |
| `#undo` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#ledger` | `HTMLDivElement` |  |
| `#balance` | `HTMLParagraphElement` |  |
| `#status` | `HTMLParagraphElement` | role=status |

## Distribution and rights

Proposed strict v0.1.0 exact original JS/CSS plus metadata/software license only. Excludes HTML, artwork, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized host markup required; actual publication pending and public npm deferred.

Only after actual verified publication, visibility and authentication:

```sh
npm install @brajesh31-dev/slime-market-ledger@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or separate art. [LICENSE](LICENSE) · [repository README](../README.md). Fictional benign craft and mock point models only.
