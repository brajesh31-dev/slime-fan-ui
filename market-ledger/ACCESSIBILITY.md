# Accessibility: Market Ledger

Native supply/points labels and text budget balance; Undo disabled empty. Read point balance separately from status.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#item` | `HTMLInputElement` | maxlength=40 |
| `#points` | `HTMLInputElement` | type=number, min=1, max=80 |
| `#add` | `HTMLButtonElement` |  |
| `#undo` | `HTMLButtonElement` |  |

Native keyboard semantics apply; summary separate from role=status not necessarily announced. Review focus after redraw, readable text, 930/390/320 CSS pixels, zoom and reduced motion. Review requirements are not certified full compliance.

[Markup](index.html) · [CSS](market-ledger.css) · [Testing](TESTING.md)
