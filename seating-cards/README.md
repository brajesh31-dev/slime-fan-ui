# Seating Cards

![Existing authorized source illustration](assets/seating-cards.webp)

Assign fictional guests to six numbered seats, prevent duplicate bookings and release each seat.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual model

Six mock places, click empty uses native selected host-provided sample key if not already present, duplicate rejected. Click occupied clears irrespective selection; reset all. Source HTML named options excluded strict code artifact, runtime generic. No real seating, people/attendance or reservation.

Six local numbered seat cards and occupied count.

Open [index.html](index.html) or serve authorized source. Deferred [classic script](seating-cards.js) uses native document-wide selectors. No runtime dependencies, custom element, exported API, persistence or network. Reload restores local state.

## Native controls and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#guest` | `HTMLSelectElement` |  |
| `#seats` | `HTMLDivElement` |  |
| `#reset` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#seats` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |
| `#status` | `HTMLParagraphElement` | role=status |

## Distribution and rights

Proposed strict v0.1.0 exact original JS/CSS plus metadata/software license only. Excludes HTML, artwork, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized host markup required; actual publication pending and public npm deferred.

Only after actual verified publication, visibility and authentication:

```sh
npm install @brajesh31-dev/slime-seating-cards@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or separate art. [LICENSE](LICENSE) · [repository README](../README.md). Fictional benign craft and mock point models only.
