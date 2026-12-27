# Basket Share

![Existing authorized source illustration](assets/basket-share.webp)

Divide fictional produce units evenly into baskets, show leftover units and fill each basket visually.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual model

Native mock units1–60 and baskets2–8; each gets floor(units/baskets) decorative tokens, remainder modulo. One card per basket, zero share valid. No actual food distribution, dietary or storage guidance.

Repeated basket cards with pseudo-unit dots.

Open [index.html](index.html) or serve authorized source. Deferred [classic script](basket-share.js) uses native document-wide selectors. No runtime dependencies, custom element, exported API, persistence or network. Reload restores local state.

## Native controls and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#units` | `HTMLInputElement` | type=range, min=1, max=60 |
| `#count` | `HTMLInputElement` | type=range, min=2, max=8 |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#baskets` | `HTMLDivElement` |  |
| `#left` | `HTMLParagraphElement` |  |

## Distribution and rights

Verified GitHub strict v0.1.0 exact original JS/CSS plus metadata/software license only. Excludes HTML, artwork, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized host markup required; GitHub version and named prerelease separately verified; public npm deferred.

With appropriate GitHub Packages authentication:

```sh
npm install @brajesh31-dev/slime-basket-share@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or separate art. [LICENSE](LICENSE) · [repository README](../README.md). Fictional benign craft and mock point models only.

### Versioned release download

[Download the exact original-code archive](https://github.com/brajesh31-dev/slime-fan-ui/releases/download/basket-share-v0.1.0/brajesh31-dev-slime-basket-share-0.1.0.tgz). Verify its SHA-256 against the [verified inventory](../docs/STAGING-GITHUB.md), then install the local archive with scripts disabled. GitHub Packages registry installation may require authentication; release downloads are a separate public route. Public npm remains unsubmitted.
