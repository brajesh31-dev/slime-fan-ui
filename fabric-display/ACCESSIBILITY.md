# Accessibility: Fabric Display

Native range/selects; width text, color and direction control values separate.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#width` | `HTMLInputElement` | type=range, min=5, max=35 |
| `#color` | `HTMLSelectElement` |  |
| `#direction` | `HTMLSelectElement` |  |

Native keyboard semantics apply; summary separate from role=status not necessarily announced. Review focus after redraw, readable text, 930/390/320 CSS pixels, zoom and reduced motion. Review requirements are not certified full compliance.

[Markup](index.html) · [CSS](fabric-display.css) · [Testing](TESTING.md)
