# Accessibility: Host Supplies

Native supply/amount labels, text per-category missing and total; no status for invalid, compare observable count.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#item` | `HTMLSelectElement` |  |
| `#amount` | `HTMLInputElement` | type=number, min=0, max=50 |
| `#update` | `HTMLButtonElement` |  |

Native keyboard semantics apply; summary separate from role=status not necessarily announced. Review focus after redraw, readable text, 930/390/320 CSS pixels, zoom and reduced motion. Review requirements are not certified full compliance.

[Markup](index.html) · [CSS](host-supplies.css) · [Testing](TESTING.md)
