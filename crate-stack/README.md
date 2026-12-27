# Crate Stack

![Existing authorized source illustration](assets/crate-stack.webp)

Calculate fictional storage crates needed for a quantity of goods; preview the stack and unused positions.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual model

Native mock goods1–80 capacity2–12; total count ceiling division, spare slots count×capacity−goods. Rendering capped to first20 spans even if count>20; reported total remains exact model count. No real packaging, shipping, load-bearing or food storage.

First20 numbered decorative crate spans.

Open [index.html](index.html) or serve authorized source. Deferred [classic script](crate-stack.js) uses native document-wide selectors. No runtime dependencies, custom element, exported API, persistence or network. Reload restores local state.

## Native controls and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#goods` | `HTMLInputElement` | type=range, min=1, max=80 |
| `#capacity` | `HTMLInputElement` | type=range, min=2, max=12 |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#stack` | `HTMLDivElement` |  |
| `#result` | `HTMLParagraphElement` |  |

## Distribution and rights

Proposed strict v0.1.0 exact original JS/CSS plus metadata/software license only. Excludes HTML, artwork, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized host markup required; actual publication pending and public npm deferred.

Only after actual verified publication, visibility and authentication:

```sh
npm install @brajesh31-dev/slime-crate-stack@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or separate art. [LICENSE](LICENSE) · [repository README](../README.md). Fictional benign craft and mock point models only.
