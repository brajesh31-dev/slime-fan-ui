# Market Stalls

![Existing authorized source illustration](assets/market-stalls.webp)

Allocate existing illustrated fictional vendor portraits to three booths over two market sessions, prevent duplicate simultaneous vendor bookings and undo each allocation.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual model

Four fixed fictional vendors, six slots in two sessions of three. Click matching occupied vendor releases; other occupied rejects, duplicate vendor in same session rejects, same vendor in other session allowed. Accepted edits snapshot allocation; Clear snapshots even empty; Undo restores allocations only, current vendor selection retained. Held named franchise runtime + CSS WebP sprite. No actual market booking, vendors, trade or commerce.

Two mock sessions, fixed portrait sprites, booth cards and occupied count.

Open [index.html](index.html) or serve authorized source. Deferred [classic script](market-stalls.js) uses native document-wide selectors. No runtime dependencies, custom element, exported API, persistence or network. Reload restores local state.

## Native controls and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#vendors` | `HTMLDivElement` |  |
| `#stalls` | `HTMLDivElement` |  |
| `#undo` | `HTMLButtonElement` |  |
| `#clear` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#vendors` | `HTMLDivElement` |  |
| `#stalls` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |
| `#status` | `HTMLParagraphElement` | role=status |

## Distribution and rights

Held source-only due branded/named runtime coupling or fixed source artwork. No new strict package coordinate; authorized source/gallery unchanged.

No new registry command. Use authorized illustrated source.

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or separate art. [LICENSE](LICENSE) · [repository README](../README.md). Fictional benign craft and mock point models only.
