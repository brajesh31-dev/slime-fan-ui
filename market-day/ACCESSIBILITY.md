# Accessibility: Market Day

Native labeled ranges and textual overlap independent visual bars.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#a` | `HTMLInputElement` | type=range, min=0, max=120 |
| `#ad` | `HTMLInputElement` | type=range, min=15, max=60 |
| `#b` | `HTMLInputElement` | type=range, min=0, max=120 |
| `#bd` | `HTMLInputElement` | type=range, min=15, max=60 |

Native keyboard semantics apply; summary separate from role=status not necessarily announced. Review focus after redraw, readable text, 930/390/320 CSS pixels, zoom and reduced motion. Review requirements are not certified full compliance.

[Markup](index.html) · [CSS](market-day.css) · [Testing](TESTING.md)
