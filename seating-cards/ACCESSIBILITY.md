# Accessibility: Seating Cards

Generated native buttons label index/current value and aria-pressed, redraw no focus restore. Fixture uses ordinal positions/summary only, never repeats host names.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#guest` | `HTMLSelectElement` |  |
| `#seats` | `HTMLDivElement` |  |
| `#reset` | `HTMLButtonElement` |  |

Native keyboard semantics apply; summary separate from role=status not necessarily announced. Review focus after redraw, readable text, 930/390/320 CSS pixels, zoom and reduced motion. Review requirements are not certified full compliance.

[Markup](index.html) · [CSS](seating-cards.css) · [Testing](TESTING.md)
